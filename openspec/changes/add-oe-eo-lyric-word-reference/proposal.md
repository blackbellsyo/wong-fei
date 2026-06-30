## Why

使用者在練唱時特別卡在 `oe` 與 `eo` 相關發音，只看一般韻母例字不足以對照歌曲裡真正遇到的詞。將歌詞中的相關單詞放進韻母查詢，可以讓使用者在不換頁的情況下快速聽、快速比對。

## What Changes

- 在既有粵拼韻母查詢中新增 `oe` / `eo` 歌詞單詞練習區。
- 從《假期》歌詞中挑出含 `oe` / `eo` 韻母家族的單詞或短詞，例如「心裡」「旅程」「盡量」「上學」「將會」。
- 每個歌詞單詞顯示中文詞與對應粵拼，並可點擊直接播放合成念讀音檔。
- 播放行為維持同頁完成，不開新視窗、不導向外部網站。

## Non-Goals

- 不新增新的頁面或新的 tab；歌詞單詞練習放在既有「韻母」tab 之下。
- 不把所有歌詞字詞都做成查詢表；本次只處理 `oe` / `eo` 難念發音相關單詞。
- 不更改原本歌詞逐句播放與粵拼念讀行為。
- 不改動聲調表。

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `holiday-lyric-audio-page`: 擴充粵拼韻母查詢，使其支援歌曲中 `oe` / `eo` 相關單詞的同頁念讀播放。

## Impact

- Affected specs: holiday-lyric-audio-page
- Affected code:
  - Modified: data/jyutping_reference.json
  - Modified: script.js
  - Modified: style.css
  - Modified: scripts/generate_spoken_audio.py
  - New: audio/reference/word-*.wav
  - Removed: none
