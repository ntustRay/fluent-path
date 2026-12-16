# 帳號與進度

前端仍是靜態 GitHub Pages。訪客不載入 Auth SDK，登入時才從本站讀取打包的 `vendor/neon-auth.js`。首次使用以 Email OTP 或 Google 建立 Neon Auth 帳號，沒有自建密碼資料表。正式站使用獨立的 Neon 專案 `fluent-path`，開發分支和 production 的 Auth、簽章及資料互相獨立。

## 資料界線

- 只有 Auth URL 和 Function URL 是公開設定。請勿在前端、Git 或 Actions 日誌保存連線字串、Cookie、OTP 或 JWT。Neon Function 使用平台注入的 `DATABASE_URL`、`NEON_AUTH_BASE_URL`、`NEON_AUTH_JWKS_URL`。
- `server/index.js` 以該分支的 JWKS 驗證 JWT 簽章、issuer、到期時間與 subject。SQL 只用已驗證的 subject 決定帳號。請求中的 X-Account 用於偵測其他分頁切換帳號。資料表位於私有 schema，已啟用 RLS，只有伺服器端 owner 存取。若改成其他 role，需另行設定授權與 policy。
- GET 取得該帳號的紀錄。PUT 只接受 1.5 MB 以內的 JSON。首次寫入用 revision 0，之後每次須帶上讀到的 revision。版本不符回傳 409，保留雙方紀錄，讓使用者下載和選擇。計分供自我學習，客戶端資料不得用來核發證書。
- `sync-model.js` 沿用第一版備份驗證並排除相片紀錄。訪客沿用 `fluentpath.en.v1`，帳號快取按 user ID 隔離。登出會移除已同步快取，未同步資料留待同一帳號重新登入。相片與相片標記存於此瀏覽器共用的 IndexedDB。

## 維護

1. 本機靜態站和 `npm test` 不需安裝套件。要更新打包檔，先執行 `npm install`，再執行 `npm run build:auth` 產生瀏覽器模組和授權清單。
2. 在測試分支啟用 Neon Auth，將測試網站 origin 加入信任清單。用 owner 在同一分支套用 [schema.sql](schema.sql)。只在開發分支把 Function 的 LOCAL_PREVIEW 設成 true 來允許 http://localhost:8000。
3. 執行 `npm run build:server`，把產生的 `dist/index.mjs` 直接放在 ZIP 根目錄，以 Node.js 24 部署為該分支的 progress Function。確認狀態為 completed。GitHub Pages 發布不會重新部署 Function。
4. 測試用的兩個公開 URL 必須同屬開發分支。正式環境只信任 https://ntustray.github.io，使用 production 的兩個 URL。執行 `npm run check:neon` 驗證 CORS、未登入拒絕與 Auth 端點，不寄信也不建立帳號。
5. 實際登入驗收需用測試信箱接收 OTP 或由 Google 授權。確認訪客複製、另一台裝置讀取、離線修改衝突、登出後還原訪客進度。公開大量寄信前，請依 [Neon Auth 上線清單](https://neon.com/docs/auth/production-checklist) 設定自有 SMTP 與 OAuth 憑證。目前用 Neon 共享服務。
