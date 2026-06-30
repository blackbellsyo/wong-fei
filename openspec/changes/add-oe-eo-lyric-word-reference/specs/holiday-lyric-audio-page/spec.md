## ADDED Requirements

### Requirement: Lyric word vowel practice

The system SHALL provide lyric-word practice entries for difficult Jyutping vowel families in the vowel reference area. Each lyric-word practice entry MUST include the lyric word text, matching Jyutping text, target vowel family, and a pronunciation audio source.

#### Scenario: Display oe and eo lyric-word entries

- **WHEN** the user views the vowel reference area
- **THEN** the system displays configured lyric-word practice entries for the `oe` and `eo` vowel families
- **THEN** each entry displays the Chinese lyric word and matching Jyutping text

##### Example: configured lyric-word entries

| Vowel family | Lyric word | Jyutping |
| ------------ | ---------- | -------- |
| eo | 心裡 | sam1 leoi5 |
| eo | 旅程 | leoi5 cing4 |
| oe | 上學 | soeng56 hok6 |
| oe | 將會 | zoeng1 wui5 |

#### Scenario: Play lyric-word pronunciation without navigation

- **WHEN** the user selects a lyric-word practice entry in the vowel reference area
- **THEN** the system loads that entry's pronunciation audio source
- **THEN** the system starts playback without opening a new page or changing the browser location

### Requirement: Lyric word reference scope

The system SHALL limit lyric-word vowel practice entries to words or short phrases that occur in the configured song lyrics and contain `oe` or `eo` vowel-family Jyutping syllables. The system MUST NOT add unrelated vocabulary to this lyric-word practice set.

#### Scenario: Include only song-derived oe and eo words

- **WHEN** a maintainer reviews the lyric-word practice data
- **THEN** every lyric-word practice entry is traceable to the configured song lyrics
- **THEN** every lyric-word practice entry contains at least one Jyutping syllable with `oe` or `eo`

##### Example: allowed and excluded entries

| Entry | Jyutping | Expected |
| ----- | -------- | -------- |
| 心裡 | sam1 leoi5 | allowed |
| 盡量 | zeon6 loeng4/loeng6 | allowed |
| 鋸 | goe3 | excluded from lyric-word practice because it is a general reference example, not a lyric word |
