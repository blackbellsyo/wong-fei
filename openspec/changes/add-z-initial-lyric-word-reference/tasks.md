## 1. z 聲母詞組資料

- [x] 1.1 實作 Z initial reference scope：從 data/lyrics.json 對照歌詞與粵拼，整理所有出現在歌曲中且至少一個音節或候選讀音以 `z` 開頭的單詞或短詞；以資料 review 確認每筆可追溯到歌詞且含 `z` 起首讀音。
- [x] 1.2 實作 Z initial lyric-word practice 的資料合約：在 data/jyutping_reference.json 新增 `z` 聲母詞組資料，每筆包含 initial、中文單詞、粵拼、sourceLine 與 audio/reference/initial-z-*.wav 路徑；以 JSON 檢查確認欄位完整。

## 2. 音檔合成

- [x] 2.1 擴充既有預先合成流程，讓 scripts/generate_spoken_audio.py 也能為 `z` 聲母詞組產生 audio/reference/initial-z-*.wav；以執行合成命令並檢查所有 initial-z 音檔存在確認。

## 3. 聲母查詢介面

- [x] 3.1 實作 Initial consonant reference tab：在既有粵拼查詢面板新增「聲母」tab，與韻母、聲調 tab 並列，切換 tab 時不換頁；以 in-app browser 檢查 tab 存在與 URL 不變確認。
- [x] 3.2 實作 Z initial lyric-word practice：在聲母 tab 內只顯示 `z` 練習區，呈現中文單詞與粵拼；以桌面與手機寬度 UI review 確認不遮擋原本歌詞練習流程。
- [x] 3.3 實作 Play z initial lyric-word pronunciation without navigation：點選任一 `z` 聲母詞組時，頁面載入該詞 audio/reference/initial-z-*.wav 並維持目前 URL；以手動點選至少三個詞組確認。

## 4. 驗證

- [x] 4.1 驗證 Spectra artifact：執行 spectra validate --changes add-z-initial-lyric-word-reference，確認 proposal、specs、tasks 通過。
- [x] 4.2 驗證頁面行為：開啟本地頁面後確認聲母 tab 顯示 `z` 詞組，點詞播放音檔來源且不換頁。
