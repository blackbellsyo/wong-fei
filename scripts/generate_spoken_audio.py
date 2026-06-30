#!/usr/bin/env python3
import argparse
import json
import shutil
import subprocess
import tempfile
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DEFAULT_LYRICS = ROOT / "data" / "lyrics.json"
DEFAULT_REFERENCE = ROOT / "data" / "jyutping_reference.json"
DEFAULT_VOICE = "Sinji"
DEFAULT_RATE = "170"


def fail(message):
    raise SystemExit(f"error: {message}")


def load_json(path):
    try:
        with path.open(encoding="utf-8") as handle:
            return json.load(handle)
    except FileNotFoundError:
        fail(f"missing data file: {path.relative_to(ROOT)}")
    except json.JSONDecodeError as error:
        fail(f"invalid JSON in {path.relative_to(ROOT)}: {error}")


def ensure_command(name):
    if not shutil.which(name):
        fail(f"missing required command: {name}")


def available_voices():
    result = subprocess.run(["say", "-v", "?"], capture_output=True, text=True, check=False)
    if result.returncode != 0:
        fail("cannot list macOS voices with say -v ?")
    return {line.split()[0] for line in result.stdout.splitlines() if line.strip()}


def validate_audio_path(value, prefix, label):
    if not isinstance(value, str) or not value:
        fail(f"{label}: missing audio path")
    path = Path(value)
    if path.is_absolute() or ".." in path.parts or path.suffix.lower() != ".wav":
        fail(f"{label}: audio path must be a relative wav path")
    if len(path.parts) < 3 or path.parts[0] != "audio" or path.parts[1] != prefix:
        fail(f"{label}: audio path must start with audio/{prefix}/")
    output = (ROOT / path).resolve()
    if ROOT.resolve() not in output.parents:
        fail(f"{label}: audio path escapes project root")
    return output


def lyric_jobs(lyrics):
    if not isinstance(lyrics, list):
        fail("lyrics data must be an array")
    jobs = []
    for row in lyrics:
        line_id = row.get("id") or "unknown"
        text = (row.get("text") or "").strip()
        if not text:
            fail(f"{line_id}: missing text")
        output = validate_audio_path(row.get("spokenAudio"), "spoken", line_id)
        jobs.append((line_id, text, output))
    return jobs


def reference_jobs(reference):
    jobs = []
    for section in ("vowels", "tones"):
        entries = reference.get(section)
        if not isinstance(entries, list) or not entries:
            fail(f"reference section {section} must be a non-empty array")
        for index, entry in enumerate(entries, start=1):
            label = f"{section}[{index}]"
            text = (entry.get("exampleText") or "").strip()
            if not text:
                fail(f"{label}: missing exampleText")
            output = validate_audio_path(entry.get("audio"), "reference", label)
            jobs.append((label, text, output))
    lyric_words = reference.get("lyricWords", [])
    if not isinstance(lyric_words, list):
        fail("reference section lyricWords must be an array")
    for index, entry in enumerate(lyric_words, start=1):
        label = f"lyricWords[{index}]"
        text = (entry.get("wordText") or "").strip()
        if not text:
            fail(f"{label}: missing wordText")
        output = validate_audio_path(entry.get("audio"), "reference", label)
        jobs.append((label, text, output))
    initial_words = reference.get("initialWords", [])
    if not isinstance(initial_words, list):
        fail("reference section initialWords must be an array")
    for index, entry in enumerate(initial_words, start=1):
        label = f"initialWords[{index}]"
        text = (entry.get("wordText") or "").strip()
        if not text:
            fail(f"{label}: missing wordText")
        output = validate_audio_path(entry.get("audio"), "reference", label)
        jobs.append((label, text, output))
    return jobs


def synthesize(text, output, voice, rate, force):
    if output.exists() and not force:
        return "skipped"
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="spoken-audio-") as tmpdir:
        aiff = Path(tmpdir) / "voice.aiff"
        say_cmd = ["say", "-v", voice, "-r", rate, "-o", str(aiff), text]
        say_result = subprocess.run(say_cmd, capture_output=True, text=True, check=False)
        if say_result.returncode != 0:
            fail(f"say failed for {output.relative_to(ROOT)}: {say_result.stderr.strip()}")

        convert_cmd = ["afconvert", "-f", "WAVE", "-d", "LEI16@22050", str(aiff), str(output)]
        convert_result = subprocess.run(convert_cmd, capture_output=True, text=True, check=False)
        if convert_result.returncode != 0:
            fail(f"afconvert failed for {output.relative_to(ROOT)}: {convert_result.stderr.strip()}")
    return "written"


def main():
    parser = argparse.ArgumentParser(description="Generate Cantonese spoken pronunciation WAV files.")
    parser.add_argument("--lyrics-json", type=Path, default=DEFAULT_LYRICS)
    parser.add_argument("--reference-json", type=Path, default=DEFAULT_REFERENCE)
    parser.add_argument("--voice", default=DEFAULT_VOICE)
    parser.add_argument("--rate", default=DEFAULT_RATE)
    parser.add_argument("--force", action="store_true")
    args = parser.parse_args()

    ensure_command("say")
    ensure_command("afconvert")
    if args.voice not in available_voices():
        fail(f"voice not available: {args.voice}")

    lyrics_path = args.lyrics_json if args.lyrics_json.is_absolute() else ROOT / args.lyrics_json
    reference_path = args.reference_json if args.reference_json.is_absolute() else ROOT / args.reference_json
    jobs = lyric_jobs(load_json(lyrics_path)) + reference_jobs(load_json(reference_path))

    written = 0
    skipped = 0
    for label, text, output in jobs:
        result = synthesize(text, output, args.voice, args.rate, args.force)
        if result == "written":
            written += 1
        else:
            skipped += 1
        print(f"{result}: {label} -> {output.relative_to(ROOT)}")

    print(f"generated pronunciation audio: {written} written, {skipped} skipped")


if __name__ == "__main__":
    main()
