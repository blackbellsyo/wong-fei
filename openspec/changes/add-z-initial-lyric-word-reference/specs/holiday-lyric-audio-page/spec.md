## ADDED Requirements

### Requirement: Initial consonant reference tab

The system SHALL provide an initial consonant reference tab in the Jyutping reference panel. The initial consonant tab MUST be available without navigating away from the lyric audio page.

#### Scenario: Open initial consonant tab

- **WHEN** the user opens the Jyutping reference panel
- **THEN** the system provides an initial consonant tab alongside the existing reference tabs
- **WHEN** the user selects the initial consonant tab
- **THEN** the system displays initial consonant practice content on the same page
- **THEN** the browser location remains unchanged

### Requirement: Z initial lyric-word practice

The system SHALL provide lyric-word practice entries for the Jyutping initial consonant `z`. Each `z` initial practice entry MUST include the lyric word text, matching Jyutping text, target initial value, source lyric line, and a pronunciation audio source.

#### Scenario: Display z initial lyric-word entries

- **WHEN** the user views the initial consonant tab
- **THEN** the system displays configured lyric-word practice entries for the `z` initial
- **THEN** each entry displays the Chinese lyric word and matching Jyutping text

##### Example: configured z initial entries

| Initial | Lyric word | Jyutping |
| ------- | ---------- | -------- |
| z | 鐘擺 | zung1 baai2 |
| z | 在這 | zoi6 ze5 |
| z | 早知 | zou2 zi1 |
| z | 將會 | zoeng1 wui5 |
| z | 超重 | ciu1 cung45/zung6 |

#### Scenario: Play z initial lyric-word pronunciation without navigation

- **WHEN** the user selects a `z` initial lyric-word practice entry
- **THEN** the system loads that entry's pronunciation audio source
- **THEN** the system starts playback without opening a new page or changing the browser location

### Requirement: Z initial reference scope

The system SHALL limit `z` initial practice entries to words or short phrases that occur in the configured song lyrics and contain at least one Jyutping syllable whose reading starts with `z`. The system MUST include entries whose alternate Jyutping reading contains a `z` initial, and MUST NOT add unrelated vocabulary to the `z` initial practice set.

#### Scenario: Include only song-derived z initial words

- **WHEN** a maintainer reviews the `z` initial practice data
- **THEN** every `z` initial practice entry is traceable to the configured song lyrics
- **THEN** every `z` initial practice entry contains at least one Jyutping syllable or alternate reading that starts with `z`

##### Example: allowed and excluded entries

| Entry | Jyutping | Expected |
| ----- | -------- | -------- |
| 鐘擺 | zung1 baai2 | allowed |
| 超重 | ciu1 cung45/zung6 | allowed because an alternate reading starts with z |
| 心裡 | sam1 leoi5 | excluded from z initial practice |
