## Context

目前 repo 只有整首來源音檔 `02 王菲 - 假期.aiff` 與 Spectra change artifacts，尚未有網頁、歌詞資料或逐句音檔。此 change 需要同時建立可審查的逐句歌詞資料、可重建的切音檔流程，以及本地靜態播放器。目標使用者是想練唱〈假期〉的台灣人，使用動機偏懶人練習：打開頁面、看到中文歌詞與粵拼、點一句、反覆聽一句，越少設定越好。

## Goals / Non-Goals

**Goals:**

- 以結構化資料保存〈假期〉逐句中文歌詞、粵拼、起訖時間與對應音檔路徑。
- 從 repo 內的 `02 王菲 - 假期.aiff` 依逐句時間切點產生一個 lyric line 對一個 audio file 的片段。
- 在本地靜態頁呈現歌詞列表，點選任一句時播放該句音檔並顯示 active/error 狀態。
- 支援懶人練唱流程，讓台灣使用者不需設定即可快速選句、重播、辨識目前練習句。

**Non-Goals:**

- 不下載、替換或串流外部音源；來源只使用 repo 內現有 AIFF。
- 不做自動對拍、逐字 karaoke highlight、歌詞授權管理或部署。
- 不建立後端、資料庫或登入流程。

## Decisions

### Editable segment manifest

使用 `data/lyrics.json` 作為頁面載入的主要資料來源，每筆 lyric line 保留 `id`、`text`、`jyutping`、`start`、`end`、`audio`。另外保留 `data/holiday_segments.csv` 作為人工審查與批次切檔的 manifest，欄位與 JSON 保持一對一，可用來重建音檔。

理由：JSON 對前端最直接，CSV 對檢查與微調時間切點較方便。兩者都明確保存起訖時間，後續修一句不必重新理解整個頁面結構。

### Scripted audio slicing

新增 `scripts/split_holiday_audio.py`，用 Python 標準庫讀取 `data/holiday_segments.csv`，從 `02 王菲 - 假期.aiff` 切出 `audio/<line-id>.wav`。腳本在缺少來源檔、缺少 manifest、缺少 start/end/audio 欄位、時間格式錯誤或切割失敗時必須停止並輸出錯誤。

理由：切音檔是可重建產物，應由 manifest 驅動，避免把切點藏在手動操作紀錄裡。使用 Python 標準庫可以在目前沒有 `ffmpeg` 的環境中完成 AIFF 到 WAV 的逐句切割。

### Static lyric player

使用 `index.html`、`style.css`、`script.js` 實作本地靜態頁。頁面啟動時 fetch `data/lyrics.json`，依資料順序渲染 lyric line；點選句子時載入該句 `audio`，播放成功後標示 active，播放失敗時在該句與全頁狀態區顯示錯誤。同一句再次點選時要從頭重播，方便使用者反覆練同一句。

理由：此專案目前沒有應用框架，靜態檔案是最小且可直接驗證的實作。練唱情境下，重播一句比完整播放器功能更重要，互動應直接貼在歌詞句子上。

### Lazy practice workflow

頁面以台灣使用者練唱為主要使用情境：中文歌詞是主文字，粵拼是輔助文字，每句播放控制直接附在該句，active state 表示目前練習句。頁面不要求使用者先選模式、匯入音檔或理解 segment manifest；資料與切檔細節留在維護層，不出現在主要練唱操作裡。

理由：目標使用者很懶惰，介面需要把「想練哪句就點哪句，再點一次就重播」做成最短路徑。

### Minimalist visual style

網站視覺採極簡主義：版面以歌詞列表與播放控制為主體，使用充足留白、低彩度配色、清楚字級階層與克制的 active/error 狀態。避免 hero 式宣傳版面、裝飾性插圖、複雜背景、卡片堆疊或會分散歌詞閱讀注意力的視覺效果。

理由：這個頁面的核心是逐句閱讀與聆聽，極簡風格能讓使用者專注在歌詞、粵拼與每句音檔之間的對應關係。

## Implementation Contract

### Editable segment manifest contract

`data/lyrics.json` MUST be an ordered array of lyric line objects. Each object MUST contain `id`, `text`, `jyutping`, `start`, `end`, and `audio`. `data/holiday_segments.csv` MUST contain the same ordered line ids and enough fields to regenerate the audio files. The `audio` value MUST point to the generated per-line audio file for that same line.

Acceptance: a content review confirms every lyric line has non-empty `id`, `text`, `start`, `end`, and `audio`; `script.js` loads `data/lyrics.json`; the splitting script can read `data/holiday_segments.csv`.

### Scripted audio slicing contract

Running `python3 scripts/split_holiday_audio.py` from the repo root MUST create one WAV audio file for every manifest row that has `start`, `end`, and `audio`. The command MUST fail loudly if a required input is missing, a row has incomplete timing, a time value is invalid, or an output path escapes `audio/`. Generated files MUST be placed under `audio/` using the paths declared in the manifest and JSON.

Acceptance: `python3 scripts/split_holiday_audio.py` exits 0 after producing the declared files; deleting or blanking one timing value makes the script exit non-zero with the affected line id in the error.

### Static lyric player contract

Opening the local page over a simple local server MUST render the lyric lines in JSON order. Selecting a line MUST play that line's generated audio file from the beginning, update active styling, and expose a visible playback error if the audio source cannot be loaded.

Acceptance: browser manual verification confirms the ordered lyric list, selectable playback, repeated click replay from the beginning, active state, and missing-audio error state; the browser console has no data-loading errors for the normal case.

### Lazy practice workflow contract

The page MUST be usable as a low-effort singing practice tool for Taiwanese users. The primary flow is: open page, scan Chinese lyric text with Jyutping support, select a line, replay the same line as needed, and visually keep track of the current practice line. The UI MUST NOT require a setup step, mode selection, manifest editing, or file-path knowledge before practice can begin.

Acceptance: browser manual verification confirms a first-time user can start practicing an arbitrary line directly from the lyric list, replay that line with one action, and identify the current practice line after looking away and returning to the page.

### Minimalist visual style contract

The page MUST use a minimalist visual style: lyric text and playback controls are the primary focus, spacing is deliberate, decoration is restrained, and practice/error states are clear without adding visual noise. The implementation MUST NOT introduce decorative hero sections, illustration-led layouts, complex backgrounds, or nested card-heavy compositions.

Acceptance: browser manual verification confirms the first viewport foregrounds the lyric experience, text hierarchy is readable on mobile and desktop, and visual decoration does not compete with lyric reading or playback controls.

## Risks / Trade-offs

- [Risk] Manual segment timing can be imperfect on first pass → Mitigation: keep editable `start` and `end` values in manifest and JSON so single-line timing can be corrected and regenerated.
- [Risk] Python's AIFF reader handles uncompressed PCM AIFF but not every compressed audio variant → Mitigation: the source file is verified as 44.1kHz 16-bit PCM AIFF, and the script fails visibly if the source cannot be decoded.
- [Risk] Browser `fetch` can fail when opening `index.html` directly from disk → Mitigation: verification uses a local static server and the README-free workflow keeps files plain.
