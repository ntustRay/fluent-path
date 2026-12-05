# FluentPath 專案架構

FluentPath 是原生 ES modules 網站。瀏覽器直接載入教材與程式，學習紀錄寫入目前裝置的 localStorage。

## 一次每日練習

1. [index.html](../../index.html) 載入 [app.js](../../app.js)。它以 `readState()` 取得目前進度，再依頁面操作顯示每日計畫。
2. [model.js](../../model.js) 的 `dailyPractice()` 從到期工作英文錯題取最多兩題，再依所選主題與練習紀錄補題。題目來自 [data/work.js](../../data/work.js)；基礎教材另在 [data/lessons.js](../../data/lessons.js)。
3. 作答由 `grade()` 判定並更新記錄。進度經 `persist()` 存回 localStorage；換裝置時，匯出與還原走 `backupText()`、`restoreBackup()`。改題幹時要保留題目 ID，舊錯題才找得到教材。

## 修改入口

要改間隔複習，先看 [測試](../../tests/learning.test.mjs) 如何建立日期與題目，再改 `model.js`。要改播放策略，從 [speech.js](../../speech.js) 的 `speak()` 查音檔與裝置語音分支。測試用 `npm test`；實際音訊和麥克風權限要在瀏覽器操作。
