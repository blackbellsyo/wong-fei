## Why

使用者練唱時覺得粵拼聲母 `z` 特別難念，需要把歌曲裡實際遇到的 `z` 開頭音節整理成可快速查詢與播放的詞組練習。現有查詢已支援韻母與聲調，但尚未提供聲母導向的歌詞詞組練習。

## What Changes

- 在既有粵拼查詢面板新增「聲母」tab。
- 聲母 tab 目前只提供 `z` 練習區，不新增其他聲母。
- 從《假期》歌詞中挑出所有含粵拼 `z` 開頭音節的單詞或短詞，包含多音候選中含 `z` 讀法的詞，例如「超重」。
- 每個 `z` 聲母詞組顯示中文詞與對應粵拼，並可點擊直接播放合成念讀音檔。
- 播放行為維持同頁完成，不開新視窗、不導向外部網站。

## Non-Goals

- 不新增獨立頁面。
- 不新增 `z` 以外的聲母資料。
- 不重整既有韻母、聲調或逐句歌詞播放流程。
- 不把所有非 `z` 詞組加入聲母 tab。

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `holiday-lyric-audio-page`: 擴充粵拼查詢，使其支援 `z` 聲母 tab、歌詞來源 `z` 聲母詞組，以及同頁合成念讀播放。

## Impact

- Affected specs: holiday-lyric-audio-page
- Affected code:
  - Modified: index.html
  - Modified: script.js
  - Modified: style.css
  - Modified: data/jyutping_reference.json
  - Modified: scripts/generate_spoken_audio.py
  - New: audio/reference/initial-z-*.wav
  - Removed: none
