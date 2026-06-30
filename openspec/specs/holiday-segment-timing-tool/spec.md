# holiday-segment-timing-tool Specification

## Purpose

TBD - created by archiving change 'add-holiday-segment-timing-tool'. Update Purpose after archive.

## Requirements

### Requirement: Load timing workspace

The system SHALL load the source song audio and the existing lyric segment data into a local timing workspace. The workspace MUST preserve the configured lyric line order.

#### Scenario: Open timing workspace

- **WHEN** the user opens the timing tool
- **THEN** the system loads the source song audio
- **THEN** the system displays lyric lines in the same order as the lyric segment data

---
### Requirement: Per-line start and end marking

The system SHALL allow the user to set a start time and end time for each lyric line. The system MUST store the marked times on the matching lyric line.

#### Scenario: Mark current lyric line timing

- **WHEN** the user selects a lyric line and marks its start and end points
- **THEN** the system stores the start and end time on that lyric line
- **THEN** the stored end time is later than the stored start time

---
### Requirement: Automatic timing draft

The system SHALL generate an initial start and end time draft for lyric lines before requiring user correction. The system MUST use locally available audio analysis, local speech recognition, or local lyric alignment methods, and MUST report which method produced the draft.

#### Scenario: Generate timing draft before correction

- **WHEN** the user runs the timing draft tool with the source audio and lyric segment data
- **THEN** the system produces proposed start and end times for lyric lines
- **THEN** each proposed lyric line includes the draft method and confidence status

#### Scenario: Report unavailable automatic method

- **WHEN** a configured automatic timing method is unavailable
- **THEN** the system reports the unavailable method
- **THEN** the system continues with an available local fallback or fails with a visible error if no local fallback can produce a draft

---
### Requirement: All-lines timing review

The system SHALL present all lyric line timing drafts for user review in lyric order. The system MUST display confidence status as a review aid, but MUST NOT hide, skip, or remove high-confidence lines from the main review flow.

#### Scenario: Review all drafted lines

- **WHEN** the timing draft contains lyric lines with mixed confidence statuses
- **THEN** the system displays all lyric lines in order
- **THEN** the user can review high-confidence, low-confidence, and invalid lines from the same ordered flow

---
### Requirement: Segment preview

The system SHALL allow the user to preview the audio segment for a lyric line using that line's current start and end time.

#### Scenario: Preview marked segment

- **WHEN** the user previews a lyric line with start and end times
- **THEN** the system plays only the audio between that lyric line's start and end time
- **THEN** playback stops at the marked end time

---
### Requirement: Lazy timing controls

The system SHALL provide low-effort controls for confirming or correcting timing drafts. The user MUST be able to accept a draft line, move to the previous line, move to the next line, replay the current segment, and nudge start or end time without manually editing CSV text.

#### Scenario: Adjust timing without editing CSV

- **WHEN** the user is reviewing a lyric line
- **THEN** the system exposes controls to nudge the start time and end time
- **THEN** the user can replay the current segment after each adjustment

#### Scenario: Accept draft with minimal action

- **WHEN** the user reviews a draft segment that sounds correct
- **THEN** the user can accept the draft with one action
- **THEN** the system advances to the next lyric line in order

---
### Requirement: Timing validation

The system SHALL validate timing data before export. The system MUST report missing start or end times, end times that are not later than start times, overlapping adjacent segments, and segments that exceed the source song duration.

#### Scenario: Reject invalid timing data

- **WHEN** the user validates or exports timing data containing an invalid lyric line
- **THEN** the system prevents export
- **THEN** the system identifies the lyric line and validation problem

---
### Requirement: Export segment timing data

The system SHALL export confirmed timing data to the existing lyric segment data files. The exported data MUST be compatible with the existing per-line audio splitting workflow.

#### Scenario: Save valid timing data

- **WHEN** all lyric lines have valid start and end times
- **THEN** the system writes the updated start and end times to `data/holiday_segments.csv`
- **THEN** the system updates `data/lyrics.json` with the same lyric order, start time, end time, and audio path values
