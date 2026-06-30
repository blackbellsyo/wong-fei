## ADDED Requirements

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

### Requirement: Spoken lyric pronunciation playback

The system SHALL support generated spoken pronunciation audio for lyric lines. Selecting the Jyutping text for a lyric line MUST play the spoken pronunciation for that line instead of the singing-practice segment.

#### Scenario: Play spoken pronunciation from Jyutping text

- **WHEN** the user selects the Jyutping text for a lyric line with an associated spoken pronunciation audio source
- **THEN** the system loads that line's spoken pronunciation audio source
- **THEN** the system starts playback without opening a new page

#### Scenario: Report unavailable spoken pronunciation

- **WHEN** the user selects the Jyutping text for a lyric line whose spoken pronunciation audio source is missing, invalid, or cannot be played
- **THEN** the system displays a visible error message identifying that spoken pronunciation playback failed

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

## MODIFIED Requirements

### Requirement: Per-line audio playback

The system SHALL associate each lyric line entry with one singing-practice audio source path. The system MUST start playback for the singing-practice audio source when the user selects the lyric text area for that lyric line, and MUST allow the same line to be replayed without requiring the user to navigate away from the lyric line.

#### Scenario: Play selected line singing-practice audio

- **WHEN** the user selects the lyric text area for a lyric line with an associated singing-practice audio source
- **THEN** the system loads that line's singing-practice audio source
- **THEN** the system starts playback for that source

#### Scenario: Replay selected line for practice

- **WHEN** the user selects the same lyric text area again after or during playback
- **THEN** the system starts that line's singing-practice audio from the beginning

### Requirement: Maintainable lyric audio data

The system SHALL keep lyric text, Jyutping text, line order, segment start time, segment end time, singing-practice audio source paths, and spoken pronunciation audio source paths in a structured data source separate from presentation markup.

#### Scenario: Load lyric data from structured source

- **WHEN** the page initializes
- **THEN** the system reads lyric line data from the structured data source
- **THEN** the rendered lyric entries match the structured data source order and content

#### Scenario: Preserve editable segment timing and audio paths

- **WHEN** a maintainer reviews the lyric audio data
- **THEN** each lyric line exposes its segment start time, segment end time, generated singing-practice audio source path, and generated spoken pronunciation audio source path in the structured data source
