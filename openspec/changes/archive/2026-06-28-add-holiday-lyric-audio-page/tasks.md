## 1. 資料契約

- [x] 1.1 建立 Editable segment manifest contract 與 Maintainable lyric audio data 所需的結構化資料契約，讓每筆資料都包含 line id、中文歌詞、粵拼、start、end 與 audio source path；以內容審查確認資料欄位完整且順序符合〈假期〉歌詞。
- [x] 1.2 匯入完整逐句歌詞資料與可審查切點，讓 Lyric line list 可依資料順序呈現全部句子，且 Lyric-based audio splitting 可依 start/end 產生片段；以人工核對確認中文歌詞、粵拼、行數與切點都符合使用者提供或審定內容。

## 2. 音檔切割

- [x] 2.1 實作 Scripted audio slicing contract，讓 `python3 scripts/split_holiday_audio.py` 從 `02 王菲 - 假期.aiff` 與 `data/holiday_segments.csv` 產生每句歌詞對應的 `audio/` WAV 片段；以執行 `python3 scripts/split_holiday_audio.py` 確認每個 manifest audio path 都有實際檔案。
- [x] 2.2 實作 Lyric-based audio splitting 的 fail-loud 驗證，讓 Scripted audio slicing contract 在缺少來源檔、缺少 manifest、缺少 start/end/audio、時間格式錯誤或 output path 逃出 `audio/` 時指明錯誤並停止；以製造一筆缺少 end 的 manifest row 執行腳本確認非零退出與錯誤訊息包含 line id。

## 3. 歌詞播放器介面

- [x] 3.1 實作 Static lyric player contract 的 Lyric line list，讓使用者開啟頁面後能看到有序的中文歌詞與粵拼列表；以瀏覽器檢查確認每句文字可讀且順序正確。
- [x] 3.2 實作 Static lyric player contract 的 Per-line audio playback，讓使用者選取任一句時播放該句對應 generated audio source，且再次選取同一句會從頭重播；以切出的音檔手動播放檢查確認選句會載入正確路徑且重播回到片段開頭。
- [x] 3.3 實作 Static lyric player contract 的 Active line feedback，讓目前選取的歌詞句子與其他句子有明確視覺差異；以瀏覽器互動檢查確認切換句子時 highlight 同步更新。
- [x] 3.4 實作 Static lyric player contract 的 Missing audio feedback，讓缺失或無法播放的 audio source 顯示明確錯誤狀態；以故意缺少一個已宣告 audio path 的音檔手動檢查確認錯誤會出現。
- [x] 3.5 實作 Minimalist visual style contract 與 Minimalist visual style，讓頁面以歌詞與播放控制為主體，使用留白、克制配色與清楚文字階層，並避免裝飾性 hero、插圖背景或卡片堆疊；以 mobile 和 desktop 瀏覽器檢查確認視覺焦點不干擾歌詞閱讀與單句播放。
- [x] 3.6 實作 Lazy practice workflow contract 與 Lazy practice workflow，讓想練唱〈假期〉的台灣使用者打開頁面後不需設定即可選句、重播同一句並辨識目前練習句；以首次使用者情境手動檢查確認 open page → choose line → replay line → resume current line 的流程不需要額外設定或檔案路徑知識。

## 4. 驗證

- [x] 4.1 驗證本地靜態頁可載入 Maintainable lyric audio data 並渲染 Lyric line list；以 local server 開啟頁面並檢查 console 無資料載入錯誤。
- [x] 4.2 驗證 Lyric-based audio splitting、Per-line audio playback、Active line feedback、Lazy practice workflow 與 Missing audio feedback 五個互動與產物需求；以腳本輸出清單與瀏覽器手動測試記錄每個場景的通過結果。
