# FluentPath

[開啟 FluentPath](https://ntustray.github.io/fluent-path/)

從[生活場景](https://ntustray.github.io/fluent-path/#places)認識身邊的物品，或到[主題課程](https://ntustray.github.io/fluent-path/#topics)練習英文對話。手機和電腦都能使用，無須登入。

## 開始學習

1. 進入[程度診斷](https://ntustray.github.io/fluent-path/#level)。16 題分單字、文法、閱讀應答和聽力，前半段的結果決定後半段題目。略過的面向標為未測完。口說和寫作另做自評。A1–B2 是選課建議，未經標準化校準，不換算檢定分數。
2. 從 10 類共 67 個空間選擇場景。客廳、廚房、浴廁、臥室、辦公室、教室和電梯有完整插圖，其他地方用物件圖卡。215 項物品與相關概念可以練聽音、回想、拼字、變體、造句和任務。試試[打開第二個抽屜找茶匙](https://ntustray.github.io/fluent-path/#world/kitchen/mission)。
3. 到「我的環境」選擇照片，點圖標記物件，填寫英文名稱、中文與例句。照片會縮小並重新編碼，和標記一起存在這個瀏覽器的 IndexedDB，不隨學習 JSON 匯出。移除前請保留原始照片。
4. 八個主題有 32 門課、96 段情境任務。依程度選擇引導、標準或挑戰模式。用文字或口說回應，對照示例後自評。作答紀錄與練習草稿包含在原有 JSON 備份內。
5. 首頁可選通勤或居家練習。手動切換英文介面後，新場景和情境課會隱藏中文提示。原有文法、單字、工作題庫和部分設定保留繁中教學說明。

## 裝置 AI 與本機資料

AI 自由對話、寫作建議與錄音回饋需要瀏覽器支援對應輸入的 [LanguageModel API](https://developer.chrome.com/docs/ai/prompt-api)。首次下載模型前會先詢問。網站不把對話、照片或錄音傳至 AI 伺服器。沒有相容模型仍可用情境分支、範例自評和錄音回聽。查字時沿用原本的外部字典服務。

## 每日練習

- 商業、AI 和程式英文各有四關，共 60 道情境題、36 個附例句的句型和 12 道寫作練習。先寫再打開範例對照，也能把自己的答案存成筆記。
- 工作英文答錯後隔天到期。到期答對會再排 3 天、7 天後複習，完成三次到期複習後移出。每天先練最多兩道到期工作英文錯題，再依偏好與練習紀錄挑題。
- 基礎加練包含原有文法、7,000 單字、多益職場題及聽力。反白英文可查字。基礎題答對後會移出錯題本。

句型教材的「跟讀」可播放例句，錄下最多 30 秒的跟讀並回聽。錄音暫存在練習視窗，關閉後清除。學習設定可開啟每日練習完成音。

## 提醒與紀錄

在「學習設定」選台灣時間，下載每日提醒的 `.ics`，再匯入行事曆並確認活動通知。Google 日曆可在電腦匯入，再從手機查看。

進度、錯題、筆記和偏好存於目前瀏覽器的 localStorage。換裝置時，在學習設定匯出 JSON，再於新裝置匯入。匯入前會確認是否以備份覆蓋現有紀錄。

## 本機執行

1. 使用 Python 3 在專案根目錄執行 `python -m http.server 8000`。
2. 開啟 `http://localhost:8000`。網站使用原生 ES modules，前端無需安裝套件。
3. 使用 Node.js 20 或更新版本執行 `npm test`，驗證字庫、題庫、音檔與學習流程。

GitHub Pages 從 `main` 發布。

`vendor/micro-cues/` 的 UI、提示音與錄音模組取自 [micro-cues 0.1.1](https://github.com/ntustRay/micro-cues/tree/24b4de81a483c629cc0b56a197f0382aa5ed59de)。更新時從同一個版本複製 `ui.css`、`audio.js` 和 `recorder.js`。

## 教材

- [原創工作英文句型與練習](data/work.js)
- [單字來源與授權](data/vocabulary-source.txt)
- [原創文法、職場閱讀與聽力題](data/lessons.js)
- [重新製作基礎聽力 MP3 的 Windows 腳本](scripts/generate-audio.ps1)

工作英文例句和工作英文聽力使用裝置英文語音。聽力題也可閱讀逐字稿。


## 新教材維護

- [場景清單](data/places.js)、[室內教材](data/interiors.js)、[任務順序](missions.js)、[主題對話](data/stories.js) 和 [診斷題](data/placement.js) 的 ID 及既有排序需保持相容。
- [插圖與語音來源](data/illustrations.txt) 包含 Twemoji 與 OpenMoji 的署名、授權和修改說明。兩套物件圖示是獨立的 SVG sprite。
- 644 段原創英語朗讀使用 Piper 合成。每段都是獨立 MP3，依序收在約 250 KB 的檔案中。讀取哪段由 [逐字稿與位移表](data/speech-map.js) 決定。瀏覽器只按需讀取，無預錄片段時使用裝置語音。
- 只有重建語音才需要 Python、piper-tts 1.9、FFmpeg 與 en_US-ljspeech-medium.onnx 和同名 .json 設定檔。從根目錄執行 `python3 scripts/render-speech.py /path/to/en_US-ljspeech-medium.onnx`，腳本會呼叫打包器。新的原始片段暫存於已排除版控的 audio/.voice-cache/。
