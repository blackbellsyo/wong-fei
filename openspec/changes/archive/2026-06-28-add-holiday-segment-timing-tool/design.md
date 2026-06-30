## Context

`add-holiday-lyric-audio-page` depends on `data/holiday_segments.csv` having start/end times for each lyric line before `scripts/split_holiday_audio.py` can produce per-line WAV files. The user has provided the lyric lines and Jyutping, but does not know the timing points and wants the machine to do the first pass. This change creates a local tool that generates an automatic timing draft first, then asks the user to make only final corrections.

## Goals / Non-Goals

**Goals:**

- Provide a local automatic first pass that proposes each lyric line's start and end time against the full song audio.
- Present all machine-generated draft timings to the user in lyric order, with confidence shown as a hint rather than a filter.
- Provide a local, low-effort UI for final correction: preview the segment, nudge if needed, accept, move to the next line.
- Export timing data into `data/holiday_segments.csv` and `data/lyrics.json` so the existing splitting script can generate audio clips.
- Fail loudly when timing data is incomplete or invalid.

**Non-Goals:**

- No cloud transcription, remote model, external lyric lookup, or downloaded audio.
- No guarantee that automatic timing is perfect; final correction remains in scope.
- No per-word karaoke timing or pitch evaluation.
- No redesign of the existing singing practice page.

## Decisions

### Automatic timing draft

Create `scripts/draft_holiday_segments.py` to generate timing draft data before the user opens the correction UI. The script reads `02 王菲 - 假期.aiff` and `data/holiday_segments.csv`, then produces proposed `start` / `end` values plus draft metadata.

Method priority:
1. **Whisper ASR** (`openai-whisper`, `language="zh"`): attempts text-alignment of lyric lines to Whisper transcription segments. If text match ratio is too low (Cantonese lyrics vs. Mandarin transcription), falls back to segment-boundary distribution using Whisper's detected speech span. If Whisper's `no_speech_prob > 0.5` on more than 70% of segments (hallucination detected), rejects Whisper output entirely.
2. **Audio-analysis fallback** (`audio-analysis:length-weighted-active-span`): distributes lyric lines proportionally by character weight across the detected active RMS span. Used when Whisper is unavailable, fails, or is unreliable.

All unavailable or rejected methods are reported in `methodStatus` in the draft JSON output.

Rationale: the user wants the machine to do the first pass. A script-first draft keeps automatic timing reproducible and separates algorithmic guesses from manual correction.

### Mark-position UX

`timing.html` provides two buttons, 「標記 Start」and 「標記 End」, placed in the time-grid alongside the Start/End inputs. Clicking either button reads `song.currentTime` (seconds, float) and writes the rounded value (`.toFixed(2)`) into the corresponding input, then calls `persistInputs()`. This removes the need for users to manually convert the audio player's `mm:ss` display into decimal seconds.

Rationale: users consistently misread `0:05` (5 seconds) as `0.05` (0.05 seconds) when typing into the number input, causing start/end values of near-zero and broken previews.

### All-lines timing review

Each draft line should carry a confidence status such as high, review, or invalid. The UI presents all lines in lyric order; the total line count may grow as users insert missing lyric lines during the correction workflow. Confidence is used as a visual hint and validation aid, not as a filter that hides high-confidence lines or jumps only to low-confidence lines.

Rationale: the goal is machine-first timing with human final review. Showing every line gives the user control, while the machine draft and one-action accept/nudge flow still keeps the correction work lightweight.

### Browser-based timing workspace

Create a separate local page, `timing.html`, with `timing.css` and `timing.js`. It loads the full song audio and lyric rows, shows one focused current line plus neighboring context, and exposes preview, replay, accept, previous line, next line, and nudge controls.

Rationale: the browser already provides precise enough audio playback controls for local correction, and keeping this separate from the practice page avoids mixing maintainer tooling with the lazy singing experience.

### Manifest-first export

Treat `data/holiday_segments.csv` as the canonical editable manifest and `data/lyrics.json` as the page-ready derived view. The timing tool exports both files with matching ids, lyric order, start/end, and audio paths.

Rationale: the existing split script reads the CSV, while the practice page reads JSON. Keeping the two outputs synchronized prevents a user from timing one file but previewing another.

### Validation before save

Add `scripts/validate_holiday_segments.py` to validate rows before export or as a CLI check. The validator checks required fields, parseable start/end, end after start, adjacent overlaps, audio path shape, duplicate ids, and duration bounds when source duration is available.

Rationale: timing errors are easy to introduce during manual marking; validation needs to happen before the split script creates misleading audio clips.

## Implementation Contract

### Browser-based timing workspace contract

The timing page MUST load the source audio and lyric data, preserve lyric order, and allow a user to review every machine-generated timing draft. For each line, the user MUST be able to preview the selected segment, replay it, accept it, move to previous line, move to next line, and nudge start/end without editing raw CSV text.

Acceptance: manual browser verification confirms the user can open a timing draft, see all lyric lines in order, preview only one line's segment, accept a correct draft with one action, adjust an incorrect boundary, replay it, and continue to the next line.

### Automatic timing draft contract

Running the draft command MUST produce proposed `start` and `end` values for lyric lines before manual correction. Each proposed line MUST include method metadata and confidence status. If a preferred local method is unavailable, the command MUST report that fact and either use a local fallback or fail loudly if no draft can be produced.

Acceptance: running the draft command on the existing song and lyric data creates draft timing values and confidence statuses; disabling or missing a preferred local method is reported visibly instead of silently pretending that method ran.

### All-lines timing review contract

The correction UI MUST surface every drafted lyric line in order. Confidence status MUST remain visible on each line, and low-confidence, invalid, missing, or overlapping lines MUST be visually distinguishable, but high-confidence lines MUST remain available in the same review flow.

Acceptance: manual browser verification confirms mixed-confidence draft data shows all lines in order, high-confidence lines remain reviewable, low-confidence or invalid lines are visually marked, and next navigation moves to the next lyric line.

### Manifest-first export contract

Export MUST write start/end values back into `data/holiday_segments.csv` and update `data/lyrics.json` with the same ids, lyric text, Jyutping, start, end, and audio paths. Export MUST preserve the current lyric order and MUST NOT drop existing lyric lines.

Acceptance: after export, a content review confirms CSV and JSON contain the same ordered line ids and timing values; `scripts/split_holiday_audio.py` can consume the exported CSV.

### Validation before save contract

Validation MUST reject missing start/end, invalid time formats, end <= start, duplicate ids, output paths outside `audio/`, adjacent overlap, and segment end times beyond the source audio duration when duration is available. Error messages MUST identify the affected lyric line id.

Acceptance: CLI validation and timing-page validation both identify the line id for invalid rows; valid timing data passes without warnings that block export.

## Risks / Trade-offs

- [Risk] Automatic timing can be imprecise for sung Cantonese → Mitigation: confidence status, preview, and nudge controls make final correction cheap before export.
- [Risk] Local ASR or forced-alignment tooling may be unavailable → Mitigation: report unavailable methods clearly and use local audio-analysis fallback when possible.
- [Risk] Browser-only file writing can be constrained by local file permissions → Mitigation: use an explicit export/download flow or a local helper script if direct write is not available.
- [Risk] CSV and JSON can drift → Mitigation: export both together and validate matching ordered ids.
