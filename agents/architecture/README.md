# FluentPath 專案架構

FluentPath 是原生 ES modules 網站。瀏覽器直接載入教材與程式，訪客學習紀錄保留在目前裝置，帳號同步由 [account.js](../../account.js) 與 [Neon Function](../../server/README.md) 處理。

## 一次每日練習

1. [index.html](../../index.html) 載入 [app.js](../../app.js)。它以 `readState()` 取得目前進度，再依頁面操作顯示每日計畫。
2. [model.js](../../model.js) 的 `dailyPractice()` 從到期工作英文錯題取最多兩題，再依所選主題與練習紀錄補題。題目來自 [data/work.js](../../data/work.js)；基礎教材另在 [data/lessons.js](../../data/lessons.js)。
3. 作答由 `grade()` 判定並更新記錄。進度經 `account.save()` 分流到訪客或目前帳號的 localStorage，再非同步寫入雲端；換裝置時，匯出與還原走 `backupText()`、`restoreBackup()`。改題幹時要保留題目 ID，舊錯題才找得到教材。

## 修改入口

要改間隔複習，先看 [測試](../../tests/learning.test.mjs) 如何建立日期與題目，再改 `model.js`。要改播放策略，從 [speech.js](../../speech.js) 的 `speak()` 查音檔與裝置語音分支。測試用 `npm test`；實際音訊和麥克風權限要在瀏覽器操作。

## 沉浸式課程與資料邊界

[app.js](../../app.js) 共用原有的導覽、字典、錄音視窗、提醒與備份。新路由交給 [studio.js](../../studio.js) 處理。首頁分派今日計畫，舊每日練習移到 `#practice`。

- [world.js](../../world.js) 解析場景、物品、模式和任務步驟。主場景由 [room-art.js](../../room-art.js) 繪製。子場景沿用物件 ID，位置和圖卡配置可更換。
- [stories.js](../../stories.js) 管理情境對話與學習者自評。[diagnosis.js](../../diagnosis.js) 分別評估四個面向。[learning.js](../../learning.js) 負責舊資料預設值、答題、五項物品能力與間隔複習。紀錄放在既有的 state.path。
- [photos.js](../../photos.js) 將照片和標籤留在 IndexedDB。[coach.js](../../coach.js) 使用瀏覽器原生模型。錄音與模型工作階段在關閉時釋放。
- [speech.js](../../speech.js) 優先讀取已打包的錄音，失敗時嘗試裝置語音。音訊無法播放或略過時，不授予聽力通過紀錄。

- [data/catalog.js](../../data/catalog.js) 整合原有錄音課和新增裝置語音課。錄音打包清單只引用舊課，避免既有位移變動。組句模式由 [builder.js](../../builder.js) 負責，記錄鍵為 `課程ID~build段落索引`，與對話自評分開。
