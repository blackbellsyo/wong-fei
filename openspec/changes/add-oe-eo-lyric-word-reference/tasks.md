## 1. 歌詞單詞資料

- [x] 1.1 實作 Lyric word reference scope：從 data/lyrics.json 對照歌詞與粵拼，整理只含 `oe` / `eo` 韻母家族且出現在歌曲中的單詞清單；以資料 review 確認每筆可追溯到歌詞且含 `oe` 或 `eo`。
- [x] 1.2 實作 Lyric word vowel practice 的資料合約：在 data/jyutping_reference.json 新增歌詞單詞練習資料，每筆包含 target vowel family、中文單詞、粵拼與 audio/reference 下的 wav 路徑；以 JSON 檢查確認欄位完整。

## 2. 音檔合成

- [x] 2.1 擴充既有預先合成流程，讓 scripts/generate_spoken_audio.py 也能為歌詞單詞練習資料產生 audio/reference/word-*.wav；以執行合成命令並檢查所有 word 音檔存在確認。

## 3. 韻母查詢介面

- [x] 3.1 實作 Lyric word vowel practice：在韻母 tab 內顯示 `oe` / `eo` 歌詞單詞練習區，呈現中文單詞與粵拼；以桌面與手機寬度 UI review 確認不遮擋原本歌詞練習流程。
- [x] 3.2 實作 Play lyric-word pronunciation without navigation：點選任一歌詞單詞練習項目時，頁面載入該詞 audio/reference/word-*.wav 並維持目前 URL；以手動點選至少三個單詞確認。

## 4. 驗證

- [x] 4.1 驗證 Spectra artifact：執行 spectra validate --changes add-oe-eo-lyric-word-reference，確認 proposal、specs、tasks 通過。
- [x] 4.2 驗證頁面行為：開啟本地頁面後確認韻母 tab 顯示 `oe` / `eo` 歌詞單詞，點詞播放音檔來源且不換頁。
