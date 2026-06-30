## Why

這個專案需要建立一個給台灣使用者練唱王菲〈假期〉的本地網頁體驗：使用者可以閱讀逐句歌詞與粵拼，並點選每一句播放依照歌詞切出的對應音檔。目標使用者很懶惰、只想方便練唱，所以頁面需要降低操作成本；Spectra 也需要明確把整首 `02 王菲 - 假期.aiff` 依歌詞切成逐句片段納入 scope，避免資料契約與實際音檔產出脫節。

## What Changes

- 新增一個本地靜態網頁能力，用於呈現〈假期〉逐句歌詞與粵拼。
- 網頁需要以「方便練唱」為核心：台灣使用者打開頁面後可以快速看到中文歌詞、粵拼與每句播放控制，不需要理解音檔結構或做額外設定。
- 從現有整首 `02 王菲 - 假期.aiff` 依逐句歌詞切出每一句獨立音檔，並把每個片段路徑貼在對應歌詞資料後面。
- 每一句歌詞都需要對應一個實際產生的獨立音檔路徑，使用者點擊該句時播放該音檔。
- 練唱操作需要懶人友善：每句要能直接重播，並能清楚看出目前練到哪一句。
- 頁面需要標示目前被選取或正在播放的句子。
- 網站視覺風格需要採極簡主義：乾淨留白、低裝飾、清楚文字階層，讓歌詞閱讀與單句播放成為畫面主體。
- 當音檔缺失、路徑錯誤或無法播放時，介面需要明確顯示錯誤狀態。
- 歌詞資料與音檔對應關係需要以可維護的資料格式管理，避免把所有內容硬寫在介面結構裡。
- 音檔切割輸出需要保留可審查的時間切點資料，讓後續能修正單句起訖時間並重建片段。

## Non-Goals (optional)

- 這個 change 不包含下載、購買或替換來源音檔；來源固定為 repo 內的 `02 王菲 - 假期.aiff`。
- 這個 change 不包含後端、資料庫、登入、部署或串流平台整合。
- 這個 change 不處理自動對拍、逐字 karaoke highlight 或完整歌曲同步時間軸。

## Capabilities

### New Capabilities

- `holiday-lyric-audio-page`: 定義本地網頁如何呈現〈假期〉逐句歌詞、粵拼、依歌詞切出的每句音檔，以及每句對應音檔播放行為。

### Modified Capabilities

(none)

## Impact

- Affected specs: holiday-lyric-audio-page
- Affected code:
  - New: index.html, style.css, script.js, data/lyrics.json, audio/
  - New: scripts/split_holiday_audio.py, data/holiday_segments.csv
  - Modified: data/lyrics.json, data/holiday_segments.csv, data/holiday_timing_draft.json, audio/line-006.wav（line-006 原來就像假期結束起訖時間修正：35.54–47.36 → 41.61–48.69）
  - Removed: (none)
