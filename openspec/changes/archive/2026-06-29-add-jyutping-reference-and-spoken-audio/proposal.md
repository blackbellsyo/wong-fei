## Why

目前練唱頁已能逐句播放歌唱切片並顯示粵拼，但使用者練習時仍需要離開頁面查韻母、聲調或確認發音。這會打斷正在練的歌詞句子，也無法直接聽到「念讀而非唱歌」的句子發音。

## What Changes

- 在現有練唱頁加入可展開的粵拼查詢面板，讓使用者在不換頁的情況下查看韻母表與聲調表。
- 聲調表只保留粵拼相關資訊與中文字例，不納入 IPA、廣拼、教院、耶魯等非必要欄位。
- 查詢表中的中文字例可直接播放對應發音音檔，播放時不得開啟新頁面。
- 中文歌詞下方的粵拼文字可點擊播放該句「念讀」音檔；原本點歌詞播放歌唱切片的練唱流程維持不變。
- 新增或更新資料結構以保存逐句念讀音檔路徑，以及查詢表例字音檔路徑。
- 建立可由專案產生或保存的粵語念讀合成音檔，用於逐句歌詞與表格例字。

## Non-Goals

- 不新增獨立查詢頁或導向外部網站。
- 不要求即時線上 TTS；音檔應預先產生並由頁面直接播放。
- 不重新設計整個練唱頁視覺風格。
- 不把聲調表擴充成完整音韻學對照表；本次只服務快速粵拼查詢。

## Capabilities

### New Capabilities

(none)

### Modified Capabilities

- `holiday-lyric-audio-page`: 擴充練唱頁，使其支援不換頁粵拼查詢、表格例字播放，以及逐句粵語念讀音檔播放。

## Impact

- Affected specs: holiday-lyric-audio-page
- Affected code:
  - Modified: index.html
  - Modified: script.js
  - Modified: style.css
  - Modified: data/lyrics.json
  - Modified: data/lyrics.schema.json
  - New: data/jyutping_reference.json
  - New: audio/spoken/*.wav
  - New: audio/reference/*.wav
  - New: scripts/generate_spoken_audio.py
  - Removed: none
