## ADDED Requirements

### Requirement: Lyric line list

The system SHALL present the song as an ordered list of lyric line entries. Each lyric line entry MUST include the original lyric text and its matching Jyutping text when Jyutping is available.

#### Scenario: Display ordered lyric entries

- **WHEN** the user opens the lyric audio page
- **THEN** the system displays lyric entries in the configured song order
- **THEN** each entry displays the Chinese lyric text and the matching Jyutping text when present

### Requirement: Per-line audio playback

The system SHALL associate each lyric line entry with one generated per-line audio source path. The system MUST start playback for the associated audio source when the user selects that lyric line, and MUST allow the same line to be replayed without requiring the user to navigate away from the lyric line.

#### Scenario: Play selected line audio

- **WHEN** the user selects a lyric line with an associated audio source
- **THEN** the system loads that line's audio source
- **THEN** the system starts playback for that source

#### Scenario: Replay selected line for practice

- **WHEN** the user selects the same lyric line again after or during playback
- **THEN** the system starts that line's audio from the beginning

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

### Requirement: Lyric-based audio splitting

The system SHALL split the source song file `02 王菲 - 假期.aiff` into one audio file per lyric line. Each generated audio file MUST correspond to the configured start and end time for the matching lyric line.

#### Scenario: Generate per-line audio files

- **WHEN** the audio splitting command runs against the configured lyric segment data
- **THEN** the system creates one audio file for each lyric line that has start and end times
- **THEN** each generated audio file path matches the audio source path stored on the corresponding lyric line entry

#### Scenario: Reject incomplete segment timing

- **WHEN** the audio splitting command finds a lyric line without a start time or end time
- **THEN** the system fails with a visible error identifying the lyric line whose timing is incomplete

### Requirement: Active line feedback

The system SHALL indicate which lyric line is currently selected for playback.

#### Scenario: Highlight selected lyric line

- **WHEN** the user selects a lyric line
- **THEN** the selected lyric line is visually distinguishable from non-selected lyric lines

### Requirement: Minimalist visual style

The system SHALL present the lyric audio page with a minimalist visual style. The page MUST prioritize readable lyric text, clear spacing, restrained decoration, and simple practice states over ornamental layout elements.

#### Scenario: Present minimalist lyric page

- **WHEN** the user opens the lyric audio page
- **THEN** the page presents the lyric list and playback controls as the primary visual focus
- **THEN** the page avoids decorative elements that compete with lyric reading or per-line playback

### Requirement: Missing audio feedback

The system SHALL surface a visible error state when a selected lyric line's audio source is missing, invalid, or cannot be played.

#### Scenario: Report unavailable audio

- **WHEN** the user selects a lyric line whose audio source cannot be played
- **THEN** the system displays a visible error message identifying that audio playback failed

### Requirement: Maintainable lyric audio data

The system SHALL keep lyric text, Jyutping text, line order, segment start time, segment end time, and audio source paths in a structured data source separate from presentation markup.

#### Scenario: Load lyric data from structured source

- **WHEN** the page initializes
- **THEN** the system reads lyric line data from the structured data source
- **THEN** the rendered lyric entries match the structured data source order and content

#### Scenario: Preserve editable segment timing

- **WHEN** a maintainer reviews the lyric audio data
- **THEN** each lyric line exposes its segment start time, segment end time, and generated audio source path in the structured data source
