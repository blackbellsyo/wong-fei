## 1. 資料與音檔合約

- [x] 1.1 實作 Maintainable lyric audio data：data/lyrics.json 每句中文歌詞可保存 spokenAudio，data/lyrics.schema.json 會驗證 spokenAudio 為 audio/spoken 下的 wav 路徑；以 schema 驗證與頁面載入成功確認。
- [x] 1.2 實作 Store reference data separately from markup：建立 data/jyutping_reference.json，提供 vowels 與 tones 結構化資料，且每筆例字包含顯示文字、粵拼與 audio/reference 下的 wav 路徑；以資料內容 review 與頁面載入成功確認。
- [x] 1.3 實作 Generated pronunciation audio assets 與 Use pre-generated audio assets for pronunciation playback：新增合成流程，能為所有 spokenAudio 與 reference audio 產出專案內 wav；以執行合成命令後檢查輸出檔存在、缺工具時非零失敗確認。

## 2. 頁面播放行為

- [x] 2.1 實作 Per-line audio playback：點中文歌詞區仍播放既有歌唱切片並可重播；以手動點選同一句兩次且音訊從頭播放確認。
- [x] 2.2 實作 Spoken lyric pronunciation playback：點歌詞下方粵拼時播放該句 spokenAudio，不觸發歌唱切片也不換頁；以手動點選粵拼並觀察播放器來源與頁面 URL 不變確認。
- [x] 2.3 實作 Keep one page-level audio playback path：歌唱切片、句子念讀、表格例字共用一致的本頁播放狀態與錯誤呈現，不允許多個來源同時播放；以手動連續切換三種播放來源確認。

## 3. 粵拼查詢介面

- [x] 3.1 實作 Expandable Jyutping reference：頁面提供可展開與收合的粵拼查詢面板，收合後不遮擋正在練習的歌詞；以桌面與手機寬度手動檢查確認。
- [x] 3.2 實作 Jyutping vowel reference table：查詢面板顯示韻母表，包含粵拼韻母、中文字例與例字粵拼，點中文字例播放 reference audio 且不換頁；以手動點選至少三個例字確認。
- [x] 3.3 實作 Jyutping tone reference table：查詢面板顯示只含粵拼相關欄位的聲調表，不顯示 IPA、Yale、廣拼或教院欄位，點中文字例播放 reference audio 且不換頁；以 UI review 與手動播放確認。

## 4. 驗證

- [x] 4.1 驗證所有新增規格與任務：執行 spectra validate --changes add-jyutping-reference-and-spoken-audio，確認 proposal、design、specs、tasks 通過。
- [x] 4.2 驗證頁面整體行為：開啟本地頁面後確認中文歌詞播放歌唱切片、粵拼播放句子念讀、韻母例字與聲調例字播放音檔、所有操作皆不換頁。
