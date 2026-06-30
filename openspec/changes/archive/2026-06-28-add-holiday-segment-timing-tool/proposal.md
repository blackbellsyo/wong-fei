## Why

目前練唱頁已經有逐句歌詞與粵拼，但 `data/holiday_segments.csv` 還缺每句 `start` / `end`，導致無法切出逐句音檔。使用者不知道時間點，也不想逐句手動從零標；需要建立一個本地工具，先由機器替王菲〈假期〉產生全部句子的 timing draft，再讓使用者逐句快速確認或微調。

## What Changes

- 新增一個本地 segment timing 工具，用於讀取整首〈假期〉音檔與現有逐句歌詞資料。
- 工具需要先自動產生每句 `start` / `end` 初稿，優先使用本機可用的語音辨識（Whisper）、歌詞對齊或音訊段落分析；若 Whisper 輸出不可靠（高 no_speech_prob 或 hallucination），需要偵測並自動切換至音訊分析 fallback，同時明確顯示原因。
- 工具需要把全部句子的 timing draft 都呈現給使用者檢查；信心狀態只作為提示與醒目標記，不用來隱藏或跳過高信心句。
- 工具需要讓使用者用最少操作逐句確認或修正：預聽目前片段、重播、微調起訖時間、接受目前句、跳到下一句，避免使用者手動編輯 CSV 或逐句從零標點。工具提供「標記 Start」與「標記 End」按鈕，讓使用者在播放中直接擷取當前音檔位置（秒數）填入欄位，不需自行換算 mm:ss 格式。
- 工具需要把確認後的 start/end 回寫到 `data/holiday_segments.csv`，並同步更新 `data/lyrics.json`，讓既有切檔腳本可以直接產生逐句音檔。
- 工具需要在缺少來源音檔、缺少歌詞資料、時間重疊、end 早於 start 或資料無法寫回時明確顯示錯誤。

## Non-Goals (optional)

- 這個 change 不要求全自動結果完美；使用者仍可做最後校正。
- 這個 change 不要求雲端語音辨識、外部 API 或下載模型；若使用自動辨識或對齊，只使用本機已可用工具，或以本地音訊分析 fallback 產生初稿。
- 這個 change 不重新設計練唱頁、不改變逐句音檔播放需求，也不取代 `add-holiday-lyric-audio-page`。
- 這個 change 不下載外部歌詞、外部音源或雲端模型。
- 這個 change 不處理逐字 karaoke highlight；只處理每句 lyric line 的 `start` / `end`。

## Capabilities

### New Capabilities

- `holiday-segment-timing-tool`: 定義本地工具如何載入整首音檔與逐句歌詞、自動產生全部句子的 timing draft、標示信心狀態、讓使用者用最少操作逐句確認或校正，並輸出既有切檔流程可使用的時間資料。

### Modified Capabilities

(none)

## Impact

- Affected specs: holiday-segment-timing-tool
- Affected code:
  - New: timing.html, timing.css, timing.js, scripts/validate_holiday_segments.py
  - New: scripts/draft_holiday_segments.py（含 Whisper ASR 整合與 no_speech_prob 可靠性判斷）
  - Modified: data/holiday_segments.csv（現為 29 行，含手動插入的新句）, data/lyrics.json, data/holiday_timing_draft.json
  - Removed: (none)
