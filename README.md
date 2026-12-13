# 誰是臥底 Online — 多人遠端手機即時連線版

支援多台手機在不同地點透過瀏覽器即時連線遊玩（開房、分享房間碼/連結、私密發詞、輪流文字描述、即時投票、白板逆轉猜詞、臥底與白板人數下限皆可設為 0）。

## 快速部署到免費雲端（推薦，讓朋友用手機直接連）

### 方法一：Zeabur / Render / Railway
1. 將本資料夾上傳至一個 GitHub 儲存庫。
2. 前往 [Render](https://render.com) 或 [Zeabur](https://zeabur.com)，選擇建立 **Web Service** 並連結該 GitHub 儲存庫。
3. 啟動指令設為 `npm start`（系統會自動偵測 `package.json` 並安裝套件）。
4. 部署完成後會得到一個公開網址（例如 `https://your-app.onrender.com`），把網址或房間連結傳給朋友，大家用手機瀏覽器打開就能直接開房連線！

## 本機或區網測試

需要安裝 Node.js 18+：

```bash
npm install
npm start
```

啟動後預設監聽 `http://localhost:3000`（若需外網測試可搭配 `ngrok http 3000` 或 Cloudflare Tunnel 產生臨時公開網址）。
