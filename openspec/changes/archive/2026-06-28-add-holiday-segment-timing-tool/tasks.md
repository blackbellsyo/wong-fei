## 1. Timing Data Foundation

- [x] 1.1 建立 Load timing workspace 所需的資料讀取流程，讓 timing tool 可載入 `02 王菲 - 假期.aiff` 與現有 `data/holiday_segments.csv` lyric order；以本地頁面檢查確認歌詞順序與 manifest 一致。
- [x] 1.2 建立 Export segment timing data 的同步輸出契約，讓 `data/holiday_segments.csv` 與 `data/lyrics.json` 保存相同 line id、start、end 與 audio path；以內容比對確認兩個檔案的 ordered ids 一致。
- [x] 1.3 建立 Automatic timing draft contract 的 draft metadata 結構，讓每句 timing draft 都保存 method 與 confidence status；以內容審查確認 draft output 能區分 high、review 與 invalid 狀態。

## 2. Automatic Timing Draft

- [x] 2.1 實作 Automatic timing draft，讓 `scripts/draft_holiday_segments.py` 從 `02 王菲 - 假期.aiff` 與 `data/holiday_segments.csv` 產生每句 start/end 初稿、method 與 confidence status；以執行 draft command 確認輸出包含 26 句 timing draft。
- [x] 2.2 實作 automatic method fallback reporting，讓本機 ASR、forced alignment 或 audio analysis 方法不可用時明確顯示原因，並在可行時使用本地 fallback；以關閉或缺少偏好方法的情境確認不會 silently pretend 成功。

## 3. Timing Tool UI

- [x] 3.1 實作 Browser-based timing workspace contract 與 draft review UI，讓使用者可載入 machine-generated timing draft 並看到目前句、鄰近句與 confidence status；以瀏覽器手動檢查確認 draft 狀態顯示在對應句子上。
- [x] 3.2 實作 Segment preview，讓使用者可播放目前 lyric line 的 start/end 範圍且播放到 end 時停止；以瀏覽器手動檢查確認 preview 不會播放到下一句。
- [x] 3.3 實作 Lazy timing controls 與 Per-line start and end marking，讓使用者可接受目前 draft、上一句、下一句、重播目前片段、微調 start/end，且不必手動編輯 CSV；以瀏覽器手動檢查確認一輪 preview → accept 或 nudge → next line 可完成，且修正後 start/end 會保存到該 lyric line。
- [x] 3.4 實作 All-lines timing review contract 與 All-lines timing review，讓 high、review、invalid、missing 或 overlapping timing draft 全部依歌詞順序顯示，信心狀態只作為視覺提示而不隱藏高信心句；以混合信心資料手動檢查 next navigation 會前往下一句且所有 26 句都可被檢查。

## 4. Validation And Export

- [x] 4.1 實作 Validation before save contract 與 Timing validation，讓缺 start/end、end <= start、重複 id、audio path 逃出 `audio/`、相鄰重疊或超出音檔長度時拒絕輸出並顯示 line id；以 CLI fixture 或手動測試確認每種錯誤會被擋下。
- [x] 4.2 實作 Manifest-first export contract 與 Export segment timing data，讓有效 timing data 可寫回 `data/holiday_segments.csv` 並同步更新 `data/lyrics.json`；以執行 export 後比對 CSV/JSON 並跑 `python3 scripts/split_holiday_audio.py` 確認可被既有切檔流程讀取。

## 6. Whisper ASR Integration

- [x] 6.1 整合 Whisper ASR 至 `scripts/draft_holiday_segments.py`，讓腳本在 `openai-whisper` 可用時優先嘗試 ASR；偵測 `no_speech_prob > 0.5` 佔多數 segment 時判定 hallucination 並 fallback，以執行腳本確認 terminal 輸出正確顯示 `localAsr` 狀態（used / unreliable / unavailable）。
- [x] 6.2 安裝 `openai-whisper` 與 `ffmpeg` 依賴，確認 `python3 -c "import whisper"` 與 `ffmpeg -version` 均可執行。

## 7. Timing Tool UX 修正

- [x] 7.1 實作 Mark-position UX：在 `timing.html` time-grid 加入「標記 Start」與「標記 End」按鈕，在 `timing.js` 加入對應 click handler，讀取 `song.currentTime.toFixed(2)` 填入對應 input 並呼叫 `persistInputs()`；以瀏覽器確認播放到任意位置後按鈕可正確寫入秒數，解決使用者將 mm:ss 誤填為小數的問題。

## 8. Lyric Line 管理

- [x] 8.1 支援在 `data/holiday_segments.csv` 中途插入新 lyric 行：更新 `holiday_segments.csv`、`lyrics.json`、`holiday_timing_draft.json`，並重新編號後續 `line-NNN` id 與 `audio/line-NNN.wav` 音檔；以瀏覽器重整後確認新行出現在正確位置。

## 5. Verification

- [x] 5.1 驗證 timing tool 在 local server 可載入音檔、歌詞資料與 automatic timing draft；以瀏覽器檢查確認 console 無資料載入錯誤。
- [x] 5.2 驗證完整標註流程可用於 machine-first lazy timing workflow；以一小段連續歌詞手動記錄 draft timing → open all-lines review → preview → accept 或 nudge → next line → export → split audio 的通過結果。
