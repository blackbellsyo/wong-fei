# holiday-lyric-audio-page Specification

## Purpose

TBD - created by archiving change 'add-holiday-lyric-audio-page'. Update Purpose after archive.

## Requirements

### Requirement: Lyric line list

The system SHALL present the song as an ordered list of lyric line entries. Each lyric line entry MUST include the original lyric text and its matching Jyutping text when Jyutping is available.

#### Scenario: Display ordered lyric entries

- **WHEN** the user opens the lyric audio page
- **THEN** the system displays lyric entries in the configured song order
- **THEN** each entry displays the Chinese lyric text and the matching Jyutping text when present

---
### Requirement: Per-line audio playback

The system SHALL associate each lyric line entry with one singing-practice audio source path. The system MUST start playback for the singing-practice audio source when the user selects the lyric text area for that lyric line, and MUST allow the same line to be replayed without requiring the user to navigate away from the lyric line.

#### Scenario: Play selected line singing-practice audio

- **WHEN** the user selects the lyric text area for a lyric line with an associated singing-practice audio source
- **THEN** the system loads that line's singing-practice audio source
- **THEN** the system starts playback for that source

#### Scenario: Replay selected line for practice

- **WHEN** the user selects the same lyric text area again after or during playback
- **THEN** the system starts that line's singing-practice audio from the beginning


<!-- @trace
source: add-jyutping-reference-and-spoken-audio
updated: 2026-06-29
code:
  - audio/spoken/line-008.wav
  - audio/spoken/line-014.wav
  - audio/reference/tone-3-fan3.wav
  - audio/reference/tone-2-fan2.wav
  - audio/reference/vowel-eo-seon1.wav
  - audio/spoken/line-017.wav
  - audio/spoken/line-019.wav
  - CLAUDE.md
  - audio/reference/tone-8-faat3.wav
  - audio/reference/vowel-i-sik1.wav
  - scripts/split_holiday_audio.py
  - audio/spoken/line-026.wav
  - index.html
  - audio/spoken/line-025.wav
  - audio/spoken/line-013.wav
  - audio/reference/vowel-i-si1.wav
  - audio/spoken/line-028.wav
  - audio/reference/tone-6-fan6.wav
  - audio/reference/vowel-u-fung1.wav
  - audio/reference/tone-4-fan4.wav
  - script.js
  - scripts/draft_holiday_segments.py
  - audio/spoken/line-007.wav
  - audio/spoken/line-002.wav
  - audio/spoken/line-011.wav
  - audio/spoken/line-021.wav
  - audio/spoken/line-005.wav
  - audio/spoken/line-020.wav
  - audio/spoken/line-024.wav
  - audio/spoken/line-022.wav
  - audio/reference/vowel-e-se1.wav
  - audio/reference/vowel-yu-syu1.wav
  - audio/spoken/line-010.wav
  - audio/reference/tone-7-fat1.wav
  - .agents/skills/spectra-discuss/SKILL.md
  - style.css
  - .spectra.yaml
  - .agents/skills/spectra-ingest/SKILL.md
  - audio/reference/vowel-i-sing1.wav
  - .agents/skills/spectra-analyze/SKILL.md
  - audio/reference/vowel-u-fu1.wav
  - audio/spoken/line-006.wav
  - audio/reference/vowel-e-sei3.wav
  - audio/spoken/line-004.wav
  - audio/reference/vowel-o-so1.wav
  - .agents/skills/spectra-ask/SKILL.md
  - .agents/skills/spectra-propose/SKILL.md
  - audio/spoken/line-009.wav
  - .agents/skills/spectra-verify/SKILL.md
  - .agents/skills/spectra-drift/SKILL.md
  - audio/reference/tone-1-fan1.wav
  - audio/spoken/line-001.wav
  - audio/spoken/line-029.wav
  - scripts/serve_range.py
  - audio/reference/vowel-aa-saa1.wav
  - .agents/skills/spectra-archive/SKILL.md
  - scripts/validate_holiday_segments.py
  - audio/spoken/line-016.wav
  - 02 王菲 - 假期.aiff
  - .agents/skills/spectra-commit/SKILL.md
  - audio/reference/tone-5-fan5.wav
  - audio/reference/vowel-a-san1.wav
  - .agents/skills/spectra-audit/SKILL.md
  - audio/spoken/line-027.wav
  - data/lyrics.json
  - audio/reference/vowel-u-fuk1.wav
  - audio/spoken/line-015.wav
  - audio/reference/vowel-oe-goe3.wav
  - data/lyrics.schema.json
  - AGENTS.md
  - audio/spoken/line-018.wav
  - audio/reference/vowel-o-sou1.wav
  - .agents/skills/spectra-apply/SKILL.md
  - scripts/convert_holiday_source.py
  - audio/reference/tone-9-fat6.wav
  - .agents/skills/spectra-debug/SKILL.md
  - audio/spoken/line-023.wav
  - data/jyutping_reference.json
  - audio/spoken/line-012.wav
  - scripts/apply_holiday_timing_draft.py
  - scripts/generate_spoken_audio.py
  - audio/spoken/line-003.wav
-->

---
### Requirement: Lazy practice workflow

The system SHALL support a low-effort singing practice workflow for Taiwanese users practicing the song. The page MUST make the Chinese lyric text, Jyutping, current practice line, replay action, and per-line playback controls immediately available without requiring setup or knowledge of the underlying audio files.

#### Scenario: Start practicing without setup

- **WHEN** the user opens the lyric audio page
- **THEN** the system displays the lyric practice interface without requiring configuration
- **THEN** the user can choose any lyric line and start practicing that line directly

#### Scenario: Track current practice line

- **WHEN** the user plays or replays a lyric line
- **THEN** the system visibly marks that lyric line as the current practice line
- **THEN** the visible mark remains clear enough for the user to resume practice after looking away

---
### Requirement: Lyric-based audio splitting

The system SHALL split the source song file `02 王菲 - 假期.aiff` into one audio file per lyric line. Each generated audio file MUST correspond to the configured start and end time for the matching lyric line.

#### Scenario: Generate per-line audio files

- **WHEN** the audio splitting command runs against the configured lyric segment data
- **THEN** the system creates one audio file for each lyric line that has start and end times
- **THEN** each generated audio file path matches the audio source path stored on the corresponding lyric line entry

#### Scenario: Reject incomplete segment timing

- **WHEN** the audio splitting command finds a lyric line without a start time or end time
- **THEN** the system fails with a visible error identifying the lyric line whose timing is incomplete

---
### Requirement: Active line feedback

The system SHALL indicate which lyric line is currently selected for playback.

#### Scenario: Highlight selected lyric line

- **WHEN** the user selects a lyric line
- **THEN** the selected lyric line is visually distinguishable from non-selected lyric lines

---
### Requirement: Minimalist visual style

The system SHALL present the lyric audio page with a minimalist visual style. The page MUST prioritize readable lyric text, clear spacing, restrained decoration, and simple practice states over ornamental layout elements.

#### Scenario: Present minimalist lyric page

- **WHEN** the user opens the lyric audio page
- **THEN** the page presents the lyric list and playback controls as the primary visual focus
- **THEN** the page avoids decorative elements that compete with lyric reading or per-line playback

---
### Requirement: Missing audio feedback

The system SHALL surface a visible error state when a selected lyric line's audio source is missing, invalid, or cannot be played.

#### Scenario: Report unavailable audio

- **WHEN** the user selects a lyric line whose audio source cannot be played
- **THEN** the system displays a visible error message identifying that audio playback failed

---
### Requirement: Maintainable lyric audio data

The system SHALL keep lyric text, Jyutping text, line order, segment start time, segment end time, singing-practice audio source paths, and spoken pronunciation audio source paths in a structured data source separate from presentation markup.

#### Scenario: Load lyric data from structured source

- **WHEN** the page initializes
- **THEN** the system reads lyric line data from the structured data source
- **THEN** the rendered lyric entries match the structured data source order and content

#### Scenario: Preserve editable segment timing and audio paths

- **WHEN** a maintainer reviews the lyric audio data
- **THEN** each lyric line exposes its segment start time, segment end time, generated singing-practice audio source path, and generated spoken pronunciation audio source path in the structured data source


<!-- @trace
source: add-jyutping-reference-and-spoken-audio
updated: 2026-06-29
code:
  - audio/spoken/line-008.wav
  - audio/spoken/line-014.wav
  - audio/reference/tone-3-fan3.wav
  - audio/reference/tone-2-fan2.wav
  - audio/reference/vowel-eo-seon1.wav
  - audio/spoken/line-017.wav
  - audio/spoken/line-019.wav
  - CLAUDE.md
  - audio/reference/tone-8-faat3.wav
  - audio/reference/vowel-i-sik1.wav
  - scripts/split_holiday_audio.py
  - audio/spoken/line-026.wav
  - index.html
  - audio/spoken/line-025.wav
  - audio/spoken/line-013.wav
  - audio/reference/vowel-i-si1.wav
  - audio/spoken/line-028.wav
  - audio/reference/tone-6-fan6.wav
  - audio/reference/vowel-u-fung1.wav
  - audio/reference/tone-4-fan4.wav
  - script.js
  - scripts/draft_holiday_segments.py
  - audio/spoken/line-007.wav
  - audio/spoken/line-002.wav
  - audio/spoken/line-011.wav
  - audio/spoken/line-021.wav
  - audio/spoken/line-005.wav
  - audio/spoken/line-020.wav
  - audio/spoken/line-024.wav
  - audio/spoken/line-022.wav
  - audio/reference/vowel-e-se1.wav
  - audio/reference/vowel-yu-syu1.wav
  - audio/spoken/line-010.wav
  - audio/reference/tone-7-fat1.wav
  - .agents/skills/spectra-discuss/SKILL.md
  - style.css
  - .spectra.yaml
  - .agents/skills/spectra-ingest/SKILL.md
  - audio/reference/vowel-i-sing1.wav
  - .agents/skills/spectra-analyze/SKILL.md
  - audio/reference/vowel-u-fu1.wav
  - audio/spoken/line-006.wav
  - audio/reference/vowel-e-sei3.wav
  - audio/spoken/line-004.wav
  - audio/reference/vowel-o-so1.wav
  - .agents/skills/spectra-ask/SKILL.md
  - .agents/skills/spectra-propose/SKILL.md
  - audio/spoken/line-009.wav
  - .agents/skills/spectra-verify/SKILL.md
  - .agents/skills/spectra-drift/SKILL.md
  - audio/reference/tone-1-fan1.wav
  - audio/spoken/line-001.wav
  - audio/spoken/line-029.wav
  - scripts/serve_range.py
  - audio/reference/vowel-aa-saa1.wav
  - .agents/skills/spectra-archive/SKILL.md
  - scripts/validate_holiday_segments.py
  - audio/spoken/line-016.wav
  - 02 王菲 - 假期.aiff
  - .agents/skills/spectra-commit/SKILL.md
  - audio/reference/tone-5-fan5.wav
  - audio/reference/vowel-a-san1.wav
  - .agents/skills/spectra-audit/SKILL.md
  - audio/spoken/line-027.wav
  - data/lyrics.json
  - audio/reference/vowel-u-fuk1.wav
  - audio/spoken/line-015.wav
  - audio/reference/vowel-oe-goe3.wav
  - data/lyrics.schema.json
  - AGENTS.md
  - audio/spoken/line-018.wav
  - audio/reference/vowel-o-sou1.wav
  - .agents/skills/spectra-apply/SKILL.md
  - scripts/convert_holiday_source.py
  - audio/reference/tone-9-fat6.wav
  - .agents/skills/spectra-debug/SKILL.md
  - audio/spoken/line-023.wav
  - data/jyutping_reference.json
  - audio/spoken/line-012.wav
  - scripts/apply_holiday_timing_draft.py
  - scripts/generate_spoken_audio.py
  - audio/spoken/line-003.wav
-->

---
### Requirement: Expandable Jyutping reference

The system SHALL provide an expandable Jyutping reference panel on the lyric audio page. The reference panel MUST be available without navigating away from the current page and MUST allow the lyric list to remain usable while the panel is closed.

#### Scenario: Open reference without leaving the lyric page

- **WHEN** the user opens the Jyutping reference panel from the lyric audio page
- **THEN** the system displays the reference content on the same page
- **THEN** the browser location remains on the lyric audio page

#### Scenario: Close reference and continue practice

- **WHEN** the user closes the Jyutping reference panel
- **THEN** the lyric list remains in the same page context
- **THEN** the current practice line remains visible or recoverable without a page reload


<!-- @trace
source: add-jyutping-reference-and-spoken-audio
updated: 2026-06-29
code:
  - audio/spoken/line-008.wav
  - audio/spoken/line-014.wav
  - audio/reference/tone-3-fan3.wav
  - audio/reference/tone-2-fan2.wav
  - audio/reference/vowel-eo-seon1.wav
  - audio/spoken/line-017.wav
  - audio/spoken/line-019.wav
  - CLAUDE.md
  - audio/reference/tone-8-faat3.wav
  - audio/reference/vowel-i-sik1.wav
  - scripts/split_holiday_audio.py
  - audio/spoken/line-026.wav
  - index.html
  - audio/spoken/line-025.wav
  - audio/spoken/line-013.wav
  - audio/reference/vowel-i-si1.wav
  - audio/spoken/line-028.wav
  - audio/reference/tone-6-fan6.wav
  - audio/reference/vowel-u-fung1.wav
  - audio/reference/tone-4-fan4.wav
  - script.js
  - scripts/draft_holiday_segments.py
  - audio/spoken/line-007.wav
  - audio/spoken/line-002.wav
  - audio/spoken/line-011.wav
  - audio/spoken/line-021.wav
  - audio/spoken/line-005.wav
  - audio/spoken/line-020.wav
  - audio/spoken/line-024.wav
  - audio/spoken/line-022.wav
  - audio/reference/vowel-e-se1.wav
  - audio/reference/vowel-yu-syu1.wav
  - audio/spoken/line-010.wav
  - audio/reference/tone-7-fat1.wav
  - .agents/skills/spectra-discuss/SKILL.md
  - style.css
  - .spectra.yaml
  - .agents/skills/spectra-ingest/SKILL.md
  - audio/reference/vowel-i-sing1.wav
  - .agents/skills/spectra-analyze/SKILL.md
  - audio/reference/vowel-u-fu1.wav
  - audio/spoken/line-006.wav
  - audio/reference/vowel-e-sei3.wav
  - audio/spoken/line-004.wav
  - audio/reference/vowel-o-so1.wav
  - .agents/skills/spectra-ask/SKILL.md
  - .agents/skills/spectra-propose/SKILL.md
  - audio/spoken/line-009.wav
  - .agents/skills/spectra-verify/SKILL.md
  - .agents/skills/spectra-drift/SKILL.md
  - audio/reference/tone-1-fan1.wav
  - audio/spoken/line-001.wav
  - audio/spoken/line-029.wav
  - scripts/serve_range.py
  - audio/reference/vowel-aa-saa1.wav
  - .agents/skills/spectra-archive/SKILL.md
  - scripts/validate_holiday_segments.py
  - audio/spoken/line-016.wav
  - 02 王菲 - 假期.aiff
  - .agents/skills/spectra-commit/SKILL.md
  - audio/reference/tone-5-fan5.wav
  - audio/reference/vowel-a-san1.wav
  - .agents/skills/spectra-audit/SKILL.md
  - audio/spoken/line-027.wav
  - data/lyrics.json
  - audio/reference/vowel-u-fuk1.wav
  - audio/spoken/line-015.wav
  - audio/reference/vowel-oe-goe3.wav
  - data/lyrics.schema.json
  - AGENTS.md
  - audio/spoken/line-018.wav
  - audio/reference/vowel-o-sou1.wav
  - .agents/skills/spectra-apply/SKILL.md
  - scripts/convert_holiday_source.py
  - audio/reference/tone-9-fat6.wav
  - .agents/skills/spectra-debug/SKILL.md
  - audio/spoken/line-023.wav
  - data/jyutping_reference.json
  - audio/spoken/line-012.wav
  - scripts/apply_holiday_timing_draft.py
  - scripts/generate_spoken_audio.py
  - audio/spoken/line-003.wav
-->

---
### Requirement: Jyutping vowel reference table

The system SHALL include a Jyutping vowel reference table. Each vowel reference entry MUST include the Jyutping vowel, a Chinese example, and the example pronunciation audio source.

#### Scenario: Display vowel reference entries

- **WHEN** the user views the Jyutping vowel reference table
- **THEN** the system displays each configured Jyutping vowel entry
- **THEN** each displayed entry includes the Jyutping value and Chinese example text

#### Scenario: Play vowel example pronunciation

- **WHEN** the user selects a Chinese example in the vowel reference table
- **THEN** the system loads that example's pronunciation audio source
- **THEN** the system starts playback without opening a new page


<!-- @trace
source: add-jyutping-reference-and-spoken-audio
updated: 2026-06-29
code:
  - audio/spoken/line-008.wav
  - audio/spoken/line-014.wav
  - audio/reference/tone-3-fan3.wav
  - audio/reference/tone-2-fan2.wav
  - audio/reference/vowel-eo-seon1.wav
  - audio/spoken/line-017.wav
  - audio/spoken/line-019.wav
  - CLAUDE.md
  - audio/reference/tone-8-faat3.wav
  - audio/reference/vowel-i-sik1.wav
  - scripts/split_holiday_audio.py
  - audio/spoken/line-026.wav
  - index.html
  - audio/spoken/line-025.wav
  - audio/spoken/line-013.wav
  - audio/reference/vowel-i-si1.wav
  - audio/spoken/line-028.wav
  - audio/reference/tone-6-fan6.wav
  - audio/reference/vowel-u-fung1.wav
  - audio/reference/tone-4-fan4.wav
  - script.js
  - scripts/draft_holiday_segments.py
  - audio/spoken/line-007.wav
  - audio/spoken/line-002.wav
  - audio/spoken/line-011.wav
  - audio/spoken/line-021.wav
  - audio/spoken/line-005.wav
  - audio/spoken/line-020.wav
  - audio/spoken/line-024.wav
  - audio/spoken/line-022.wav
  - audio/reference/vowel-e-se1.wav
  - audio/reference/vowel-yu-syu1.wav
  - audio/spoken/line-010.wav
  - audio/reference/tone-7-fat1.wav
  - .agents/skills/spectra-discuss/SKILL.md
  - style.css
  - .spectra.yaml
  - .agents/skills/spectra-ingest/SKILL.md
  - audio/reference/vowel-i-sing1.wav
  - .agents/skills/spectra-analyze/SKILL.md
  - audio/reference/vowel-u-fu1.wav
  - audio/spoken/line-006.wav
  - audio/reference/vowel-e-sei3.wav
  - audio/spoken/line-004.wav
  - audio/reference/vowel-o-so1.wav
  - .agents/skills/spectra-ask/SKILL.md
  - .agents/skills/spectra-propose/SKILL.md
  - audio/spoken/line-009.wav
  - .agents/skills/spectra-verify/SKILL.md
  - .agents/skills/spectra-drift/SKILL.md
  - audio/reference/tone-1-fan1.wav
  - audio/spoken/line-001.wav
  - audio/spoken/line-029.wav
  - scripts/serve_range.py
  - audio/reference/vowel-aa-saa1.wav
  - .agents/skills/spectra-archive/SKILL.md
  - scripts/validate_holiday_segments.py
  - audio/spoken/line-016.wav
  - 02 王菲 - 假期.aiff
  - .agents/skills/spectra-commit/SKILL.md
  - audio/reference/tone-5-fan5.wav
  - audio/reference/vowel-a-san1.wav
  - .agents/skills/spectra-audit/SKILL.md
  - audio/spoken/line-027.wav
  - data/lyrics.json
  - audio/reference/vowel-u-fuk1.wav
  - audio/spoken/line-015.wav
  - audio/reference/vowel-oe-goe3.wav
  - data/lyrics.schema.json
  - AGENTS.md
  - audio/spoken/line-018.wav
  - audio/reference/vowel-o-sou1.wav
  - .agents/skills/spectra-apply/SKILL.md
  - scripts/convert_holiday_source.py
  - audio/reference/tone-9-fat6.wav
  - .agents/skills/spectra-debug/SKILL.md
  - audio/spoken/line-023.wav
  - data/jyutping_reference.json
  - audio/spoken/line-012.wav
  - scripts/apply_holiday_timing_draft.py
  - scripts/generate_spoken_audio.py
  - audio/spoken/line-003.wav
-->

---
### Requirement: Jyutping tone reference table

The system SHALL include a Jyutping tone reference table. The tone reference table MUST include only Jyutping-focused tone information and MUST NOT include non-Jyutping romanization columns.

#### Scenario: Display Jyutping-only tone reference

- **WHEN** the user views the tone reference table
- **THEN** the system displays configured tone class, tone value, Jyutping tone number, and Chinese example text
- **THEN** the system does not display IPA, Yale, Guangzhou romanization, or education-institute romanization columns

#### Scenario: Play tone example pronunciation

- **WHEN** the user selects a Chinese example in the tone reference table
- **THEN** the system loads that example's pronunciation audio source
- **THEN** the system starts playback without opening a new page


<!-- @trace
source: add-jyutping-reference-and-spoken-audio
updated: 2026-06-29
code:
  - audio/spoken/line-008.wav
  - audio/spoken/line-014.wav
  - audio/reference/tone-3-fan3.wav
  - audio/reference/tone-2-fan2.wav
  - audio/reference/vowel-eo-seon1.wav
  - audio/spoken/line-017.wav
  - audio/spoken/line-019.wav
  - CLAUDE.md
  - audio/reference/tone-8-faat3.wav
  - audio/reference/vowel-i-sik1.wav
  - scripts/split_holiday_audio.py
  - audio/spoken/line-026.wav
  - index.html
  - audio/spoken/line-025.wav
  - audio/spoken/line-013.wav
  - audio/reference/vowel-i-si1.wav
  - audio/spoken/line-028.wav
  - audio/reference/tone-6-fan6.wav
  - audio/reference/vowel-u-fung1.wav
  - audio/reference/tone-4-fan4.wav
  - script.js
  - scripts/draft_holiday_segments.py
  - audio/spoken/line-007.wav
  - audio/spoken/line-002.wav
  - audio/spoken/line-011.wav
  - audio/spoken/line-021.wav
  - audio/spoken/line-005.wav
  - audio/spoken/line-020.wav
  - audio/spoken/line-024.wav
  - audio/spoken/line-022.wav
  - audio/reference/vowel-e-se1.wav
  - audio/reference/vowel-yu-syu1.wav
  - audio/spoken/line-010.wav
  - audio/reference/tone-7-fat1.wav
  - .agents/skills/spectra-discuss/SKILL.md
  - style.css
  - .spectra.yaml
  - .agents/skills/spectra-ingest/SKILL.md
  - audio/reference/vowel-i-sing1.wav
  - .agents/skills/spectra-analyze/SKILL.md
  - audio/reference/vowel-u-fu1.wav
  - audio/spoken/line-006.wav
  - audio/reference/vowel-e-sei3.wav
  - audio/spoken/line-004.wav
  - audio/reference/vowel-o-so1.wav
  - .agents/skills/spectra-ask/SKILL.md
  - .agents/skills/spectra-propose/SKILL.md
  - audio/spoken/line-009.wav
  - .agents/skills/spectra-verify/SKILL.md
  - .agents/skills/spectra-drift/SKILL.md
  - audio/reference/tone-1-fan1.wav
  - audio/spoken/line-001.wav
  - audio/spoken/line-029.wav
  - scripts/serve_range.py
  - audio/reference/vowel-aa-saa1.wav
  - .agents/skills/spectra-archive/SKILL.md
  - scripts/validate_holiday_segments.py
  - audio/spoken/line-016.wav
  - 02 王菲 - 假期.aiff
  - .agents/skills/spectra-commit/SKILL.md
  - audio/reference/tone-5-fan5.wav
  - audio/reference/vowel-a-san1.wav
  - .agents/skills/spectra-audit/SKILL.md
  - audio/spoken/line-027.wav
  - data/lyrics.json
  - audio/reference/vowel-u-fuk1.wav
  - audio/spoken/line-015.wav
  - audio/reference/vowel-oe-goe3.wav
  - data/lyrics.schema.json
  - AGENTS.md
  - audio/spoken/line-018.wav
  - audio/reference/vowel-o-sou1.wav
  - .agents/skills/spectra-apply/SKILL.md
  - scripts/convert_holiday_source.py
  - audio/reference/tone-9-fat6.wav
  - .agents/skills/spectra-debug/SKILL.md
  - audio/spoken/line-023.wav
  - data/jyutping_reference.json
  - audio/spoken/line-012.wav
  - scripts/apply_holiday_timing_draft.py
  - scripts/generate_spoken_audio.py
  - audio/spoken/line-003.wav
-->

---
### Requirement: Spoken lyric pronunciation playback

The system SHALL support generated spoken pronunciation audio for lyric lines. Selecting the Jyutping text for a lyric line MUST play the spoken pronunciation for that line instead of the singing-practice segment.

#### Scenario: Play spoken pronunciation from Jyutping text

- **WHEN** the user selects the Jyutping text for a lyric line with an associated spoken pronunciation audio source
- **THEN** the system loads that line's spoken pronunciation audio source
- **THEN** the system starts playback without opening a new page

#### Scenario: Report unavailable spoken pronunciation

- **WHEN** the user selects the Jyutping text for a lyric line whose spoken pronunciation audio source is missing, invalid, or cannot be played
- **THEN** the system displays a visible error message identifying that spoken pronunciation playback failed


<!-- @trace
source: add-jyutping-reference-and-spoken-audio
updated: 2026-06-29
code:
  - audio/spoken/line-008.wav
  - audio/spoken/line-014.wav
  - audio/reference/tone-3-fan3.wav
  - audio/reference/tone-2-fan2.wav
  - audio/reference/vowel-eo-seon1.wav
  - audio/spoken/line-017.wav
  - audio/spoken/line-019.wav
  - CLAUDE.md
  - audio/reference/tone-8-faat3.wav
  - audio/reference/vowel-i-sik1.wav
  - scripts/split_holiday_audio.py
  - audio/spoken/line-026.wav
  - index.html
  - audio/spoken/line-025.wav
  - audio/spoken/line-013.wav
  - audio/reference/vowel-i-si1.wav
  - audio/spoken/line-028.wav
  - audio/reference/tone-6-fan6.wav
  - audio/reference/vowel-u-fung1.wav
  - audio/reference/tone-4-fan4.wav
  - script.js
  - scripts/draft_holiday_segments.py
  - audio/spoken/line-007.wav
  - audio/spoken/line-002.wav
  - audio/spoken/line-011.wav
  - audio/spoken/line-021.wav
  - audio/spoken/line-005.wav
  - audio/spoken/line-020.wav
  - audio/spoken/line-024.wav
  - audio/spoken/line-022.wav
  - audio/reference/vowel-e-se1.wav
  - audio/reference/vowel-yu-syu1.wav
  - audio/spoken/line-010.wav
  - audio/reference/tone-7-fat1.wav
  - .agents/skills/spectra-discuss/SKILL.md
  - style.css
  - .spectra.yaml
  - .agents/skills/spectra-ingest/SKILL.md
  - audio/reference/vowel-i-sing1.wav
  - .agents/skills/spectra-analyze/SKILL.md
  - audio/reference/vowel-u-fu1.wav
  - audio/spoken/line-006.wav
  - audio/reference/vowel-e-sei3.wav
  - audio/spoken/line-004.wav
  - audio/reference/vowel-o-so1.wav
  - .agents/skills/spectra-ask/SKILL.md
  - .agents/skills/spectra-propose/SKILL.md
  - audio/spoken/line-009.wav
  - .agents/skills/spectra-verify/SKILL.md
  - .agents/skills/spectra-drift/SKILL.md
  - audio/reference/tone-1-fan1.wav
  - audio/spoken/line-001.wav
  - audio/spoken/line-029.wav
  - scripts/serve_range.py
  - audio/reference/vowel-aa-saa1.wav
  - .agents/skills/spectra-archive/SKILL.md
  - scripts/validate_holiday_segments.py
  - audio/spoken/line-016.wav
  - 02 王菲 - 假期.aiff
  - .agents/skills/spectra-commit/SKILL.md
  - audio/reference/tone-5-fan5.wav
  - audio/reference/vowel-a-san1.wav
  - .agents/skills/spectra-audit/SKILL.md
  - audio/spoken/line-027.wav
  - data/lyrics.json
  - audio/reference/vowel-u-fuk1.wav
  - audio/spoken/line-015.wav
  - audio/reference/vowel-oe-goe3.wav
  - data/lyrics.schema.json
  - AGENTS.md
  - audio/spoken/line-018.wav
  - audio/reference/vowel-o-sou1.wav
  - .agents/skills/spectra-apply/SKILL.md
  - scripts/convert_holiday_source.py
  - audio/reference/tone-9-fat6.wav
  - .agents/skills/spectra-debug/SKILL.md
  - audio/spoken/line-023.wav
  - data/jyutping_reference.json
  - audio/spoken/line-012.wav
  - scripts/apply_holiday_timing_draft.py
  - scripts/generate_spoken_audio.py
  - audio/spoken/line-003.wav
-->

---
### Requirement: Generated pronunciation audio assets

The system SHALL keep generated pronunciation audio assets in project-local audio paths. Generated pronunciation audio assets MUST cover lyric spoken pronunciation entries and Jyutping reference example entries that are configured for playback.

#### Scenario: Generate lyric spoken pronunciation assets

- **WHEN** the pronunciation audio generation workflow runs against lyric lines with Chinese text
- **THEN** the system creates one spoken pronunciation audio file for each configured lyric line that requires spoken playback
- **THEN** each generated lyric spoken pronunciation file path matches the spoken pronunciation path stored on the corresponding lyric line entry

#### Scenario: Generate reference example pronunciation assets

- **WHEN** the pronunciation audio generation workflow runs against the configured Jyutping reference entries
- **THEN** the system creates one pronunciation audio file for each configured reference example that requires playback
- **THEN** each generated reference audio file path matches the pronunciation path stored on the corresponding reference entry

<!-- @trace
source: add-jyutping-reference-and-spoken-audio
updated: 2026-06-29
code:
  - audio/spoken/line-008.wav
  - audio/spoken/line-014.wav
  - audio/reference/tone-3-fan3.wav
  - audio/reference/tone-2-fan2.wav
  - audio/reference/vowel-eo-seon1.wav
  - audio/spoken/line-017.wav
  - audio/spoken/line-019.wav
  - CLAUDE.md
  - audio/reference/tone-8-faat3.wav
  - audio/reference/vowel-i-sik1.wav
  - scripts/split_holiday_audio.py
  - audio/spoken/line-026.wav
  - index.html
  - audio/spoken/line-025.wav
  - audio/spoken/line-013.wav
  - audio/reference/vowel-i-si1.wav
  - audio/spoken/line-028.wav
  - audio/reference/tone-6-fan6.wav
  - audio/reference/vowel-u-fung1.wav
  - audio/reference/tone-4-fan4.wav
  - script.js
  - scripts/draft_holiday_segments.py
  - audio/spoken/line-007.wav
  - audio/spoken/line-002.wav
  - audio/spoken/line-011.wav
  - audio/spoken/line-021.wav
  - audio/spoken/line-005.wav
  - audio/spoken/line-020.wav
  - audio/spoken/line-024.wav
  - audio/spoken/line-022.wav
  - audio/reference/vowel-e-se1.wav
  - audio/reference/vowel-yu-syu1.wav
  - audio/spoken/line-010.wav
  - audio/reference/tone-7-fat1.wav
  - .agents/skills/spectra-discuss/SKILL.md
  - style.css
  - .spectra.yaml
  - .agents/skills/spectra-ingest/SKILL.md
  - audio/reference/vowel-i-sing1.wav
  - .agents/skills/spectra-analyze/SKILL.md
  - audio/reference/vowel-u-fu1.wav
  - audio/spoken/line-006.wav
  - audio/reference/vowel-e-sei3.wav
  - audio/spoken/line-004.wav
  - audio/reference/vowel-o-so1.wav
  - .agents/skills/spectra-ask/SKILL.md
  - .agents/skills/spectra-propose/SKILL.md
  - audio/spoken/line-009.wav
  - .agents/skills/spectra-verify/SKILL.md
  - .agents/skills/spectra-drift/SKILL.md
  - audio/reference/tone-1-fan1.wav
  - audio/spoken/line-001.wav
  - audio/spoken/line-029.wav
  - scripts/serve_range.py
  - audio/reference/vowel-aa-saa1.wav
  - .agents/skills/spectra-archive/SKILL.md
  - scripts/validate_holiday_segments.py
  - audio/spoken/line-016.wav
  - 02 王菲 - 假期.aiff
  - .agents/skills/spectra-commit/SKILL.md
  - audio/reference/tone-5-fan5.wav
  - audio/reference/vowel-a-san1.wav
  - .agents/skills/spectra-audit/SKILL.md
  - audio/spoken/line-027.wav
  - data/lyrics.json
  - audio/reference/vowel-u-fuk1.wav
  - audio/spoken/line-015.wav
  - audio/reference/vowel-oe-goe3.wav
  - data/lyrics.schema.json
  - AGENTS.md
  - audio/spoken/line-018.wav
  - audio/reference/vowel-o-sou1.wav
  - .agents/skills/spectra-apply/SKILL.md
  - scripts/convert_holiday_source.py
  - audio/reference/tone-9-fat6.wav
  - .agents/skills/spectra-debug/SKILL.md
  - audio/spoken/line-023.wav
  - data/jyutping_reference.json
  - audio/spoken/line-012.wav
  - scripts/apply_holiday_timing_draft.py
  - scripts/generate_spoken_audio.py
  - audio/spoken/line-003.wav
-->