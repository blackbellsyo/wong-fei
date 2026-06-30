## Context

現有頁面是靜態練唱頁，從 data/lyrics.json 載入逐句歌詞、粵拼、切點與歌唱切片音檔。使用者需要在同一頁快速查韻母與聲調，並能播放中文字例及整句粵語念讀，核心限制是不換頁、不打斷目前練習中的歌詞。

## Goals / Non-Goals

**Goals:**

- 在同一頁提供可展開的粵拼查詢面板。
- 保留現有點歌詞播放歌唱切片的練唱行為。
- 新增點粵拼播放整句念讀音檔的行為。
- 將韻母、聲調例字與其音檔路徑放在結構化資料中。
- 使用預先合成並存放於專案內的音檔，讓播放可離線且穩定。

**Non-Goals:**

- 不新增後端服務。
- 不在使用者點擊時呼叫線上 TTS。
- 不導向 jyutping.org 或其他外部頁面播放音檔。
- 不重建整個練唱頁或 timing tool。

## Decisions

### Use pre-generated audio assets for pronunciation playback

念讀音檔與例字音檔採預先合成並存放在 audio/spoken 與 audio/reference。這比瀏覽器 speechSynthesis 穩定，因為使用者裝置未必有粵語語音，也避免點擊時等待外部服務。

Alternative considered: 使用瀏覽器 speechSynthesis 即時念讀。拒絕原因是粵語 voice 支援不可靠，且可能念成國語或英文。

### Keep one page-level audio playback path

頁面可沿用現有 audio 播放元件或同等的單一播放協調器來播放歌唱切片、念讀句子與表格例字。播放來源不同，但行為一致：設定來源、從頭播放、在本頁顯示狀態或錯誤。

Alternative considered: 每個表格例字各自建立 audio 元件。拒絕原因是狀態較難控管，且多音檔同時播放風險較高。

### Store reference data separately from markup

韻母表與聲調表放在 data/jyutping_reference.json，而不是硬寫在 HTML。資料包含顯示文字、粵拼值、中文字例與音檔路徑；聲調表只保存粵拼需要的欄位。

Alternative considered: 直接把表格寫進 index.html。拒絕原因是後續調整例字或音檔路徑時容易混入 UI markup，維護成本較高。

## Implementation Contract

Behavior: 使用者在練唱頁中點歌詞文字時播放現有歌唱切片；點該句粵拼時播放合成的念讀音檔；開啟粵拼查詢面板時仍留在同一頁；點查詢表中文字例時播放對應例字音檔。

Interface / data shape: data/lyrics.json 的每句資料新增 spokenAudio 欄位，保存 audio/spoken 下的相對 wav 路徑。data/lyrics.schema.json 必須驗證 spokenAudio。data/jyutping_reference.json 保存 vowels 與 tones 兩組資料；vowels 條目至少包含 jyutping、exampleText、exampleJyutping、audio；tones 條目至少包含 toneClass、toneValue、jyutpingTone、exampleText、exampleJyutping、audio。

Failure modes: 歌詞資料或查詢資料載入失敗時，頁面顯示可見錯誤。任一音檔缺失或不可播放時，頁面顯示可見錯誤並指出是練唱、念讀或例字播放失敗。音檔合成腳本遇到缺少文字、缺少合成工具、輸出路徑不合法或產生失敗時必須以非零狀態結束並列出失敗項目。

Acceptance criteria: Spectra validate 通過；歌詞資料 schema 驗證通過；合成流程能為所有配置的歌詞念讀與查詢例字產出 wav；手動在頁面測試時，點中文歌詞播放歌唱切片、點粵拼播放念讀、點表格例字播放例字，且瀏覽器不換頁。

Scope boundaries: 本 change 只處理假期練唱頁、粵拼查詢資料、音檔路徑資料與合成腳本。不處理 timing tool 的互動流程，不新增多歌曲資料模型，不要求真實人聲錄音取代合成音檔。

## Risks / Trade-offs

- [Risk] 本機或執行環境沒有可用的粵語語音合成工具 → Mitigation: 合成腳本必須 fail loud，並在錯誤中說明缺少的工具或 voice。
- [Risk] 合成音色不像真人錄音 → Mitigation: 資料路徑固定後，可日後以人工錄音替換同名音檔，不需改 UI 合約。
- [Risk] 查詢面板在手機遮住歌詞 → Mitigation: 採可收合面板，關閉後不占用主練唱區；展開狀態限制高度並允許面板內捲動。
