# 蒔客 SHI KE｜客語積木互動遊樂園

碰一下，數一下，開口說客話！

這是一個可直接放上靜態主機的六頁網站，以 HTML5、CSS3、原生 JavaScript 製作。字型、插畫和 QR Code 程式已放在專案內，不必安裝前端套件或連線到字型服務。

## 快速啟動

1. 解壓縮後進入含有 `index.html` 的 `shike` 資料夾。
2. 建議用 HTTP 或 HTTPS 啟動，以便測試網址更新與 QR Code。部分受管理的瀏覽器會限制直接開啟本機 HTML 檔案。
3. 電腦若有 Python 3，在該資料夾開啟終端機，執行以下指令。在 Windows 也可以把 `python3` 改為 `py`。

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

瀏覽器開啟 <http://127.0.0.1:3000/>。按 Ctrl+C 停止。正式上線時將整個資料夾的內容放到支援 HTTPS 的靜態主機，保留目錄和檔案名稱的大小寫。

## Render 部署

- 網址為 [one219.onrender.com](https://one219.onrender.com/)，例如 [四縣腔 3 號卡](https://one219.onrender.com/learn.html?number=3&accent=sixian)。
- Render 的「1219」Web Service 會在 GitHub `main` 分支更新時，依根目錄的 `Dockerfile` 自動建置。GitHub Pages 則使用獨立的 `gh-pages` 分支。
- 容器使用 Node.js 24，以非 root 帳號啟動 `node index.js`，監聽 `0.0.0.0` 和 Render 提供的 `PORT`。可透過 `/healthz` 檢查是否回應 OK。
- 本機可用 `npm start` 在 10000 連接埠啟動。若只需要靜態檔案，執行 `npm run build` 後取用 `dist/` 即可。

## 網站導覽

| 頁面 | 可以做什麼 |
| --- | --- |
| `index.html` | 從「碰一碰、數一數、說一說」進入圖鑑、遊戲和學習卡。 |
| `about.html` | 按方向鍵、頁碼或翻頁按鈕，閱讀四頁品牌繪本。 |
| `products.html` | 點選四種產品、試選數字和運算符號、比較「山、水、田」音節，查看 NFC 教學。 |
| `learn.html` | 選擇 0～9、切換四縣腔與海陸腔、前後翻卡，從學習卡開啟外部辭典或播放已設定的錄音。 |
| `play.html` | 從地圖選擇關卡，每局五題。可按「給我小提示」、重試、重玩、前往下一關或返回地圖。 |
| `contact.html` | 展開常見問題，選擇商品或合作詢問，完成驗證後預覽、複製或下載詢問信。 |

三關皆可單獨進入。第一關預設數小苗選積木，錄音備齊後改用聽音選積木，也能選擇看圖試玩。第二關依拼音選數字。第三關每局包含加、減、乘、除與一題隨機加練，答案 0～9，沒有負數或餘數。答錯不扣分。完成每一種關卡可得到一株小苗，重玩同一關不會重複計入。

頁首的喇叭只切換遊戲音效，學習卡和第一關的客語播放有獨立按鈕。瀏覽器的「減少動態效果」設定會縮短動畫。網頁不要求麥克風權限。

## NFC 與 QR Code

先試開 [四縣腔 3 號卡](learn.html?number=3&accent=sixian) 或 [海陸腔 8 號卡](learn.html?number=8&accent=hailu)。

1. 網站上線後，開啟「客語學習」，先選數字和腔調。
2. 按「學習卡 QR Code」即可看到這一張卡的網址。按「複製網址」或從網址列複製。查詢參數 `number` 接受 0～9，`accent` 接受 `sixian` 或 `hailu`。例如 `learn.html?number=3&accent=sixian`。
3. 用 NFC 寫入工具將含有正式網域的完整 HTTPS 網址寫成 NDEF URI 記錄，先用手機測試，再決定是否鎖定標籤。網站負責開卡，手機系統負責讀取標籤。
4. 手機解鎖後靠近標籤，點系統提示。沒有 NFC 的裝置可以掃碼或用網站選單。QR Code 在瀏覽器內產生，不會把網址送到第三方服務。

私人預覽須有存取權限。不要將私人預覽或 localhost 網址寫入要發給家庭的標籤。以 `file://` 直接開檔時，會隱藏 QR Code 按鈕。

## 更換圖像及 Logo

建議先保留原檔，準備同檔名、同格式、近似比例的素材後再覆蓋。若使用新檔名，請全專案搜尋舊檔名並更新 HTML、CSS 或 JavaScript 的引用，也要一併更新圖片替代文字。

| 位置 | 用途與建議 |
| --- | --- |
| `assets/logo/shike.svg` | 導覽、頁尾與繪本共用的彩色 Logo，依附圖重繪，建議替換為正式透明向量檔。英文字 SHI KE 另由 `js/main.js` 排版。 |
| `assets/logo/sprout.svg` | 瀏覽器分頁圖示。 |
| `assets/products/` | `touch.webp`、`numbers.webp`、`math.webp`、`sound.webp`、`box.webp`、`nfc.webp`。建議使用方形透明去背圖。現有圖為概念插畫。 |
| `assets/characters/` | `tiger.webp`、`read.webp`、`speak.webp`，分別為揮手、讀書、說話的小石虎。 |
| `assets/images/meadow.webp` | 首頁完整主視覺，含石虎和積木。建議比例 2.6 比 1，左側留文字空間，右側是手機版取景主體。 |
| `assets/images/family.webp` | 祖孫共學故事插圖，方形。 |
| `assets/images/map.webp`、`map-mobile.webp` | 橫式與直式地圖。更換後請在 `css/play.css` 檢查三個關卡的相對位置。 |

共用色票和導覽在 `css/base.css`，各頁有自己的同名 CSS。學習和遊戲共用 `css/learning.css`、`js/learning.js`。中文字型為 Noto Sans TC，拉丁文與數字為 Nunito。為縮短下載時間，字型只打包網站需要的字元，新增文字若缺字會使用系統字型。可在 `assets/fonts/` 換成完整 WOFF2 並保留授權文件。

## 加入客語音檔

交付版未包含客語錄音，沒有使用國語或合成語音代替。請取得可供網站公開播放的授權，逐一確認數字與腔調。

1. 四縣腔放入 `assets/audio/sixian/`，海陸腔放入 `assets/audio/hailu/`。兩個資料夾各放 `0.mp3`～`9.mp3`，每個檔案只念一個數字，建議音量一致、前後留白短。
2. 在 `js/content.js` 的 `recordings` 填入已備妥的數字。僅有四縣腔 3 號時，可填 `sixian: [3]`。全部 20 段備妥後如下。

```js
recordings: {
  sixian: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  hailu:  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
},
```

3. 如用其他副檔名或目錄，調整同檔的 `audioPath()`。重新整理學習卡，點「聽發音」。播放時按鈕會顯示聲波，再按一次可以停止。
4. 單張卡只要有對應錄音就能播放。第一關在該腔調十段皆已登錄時啟用聽力模式，點「開始遊戲」後播放，可重聽。播放失敗時改回看圖試玩。正式錄音上線後，仍應請熟悉兩種腔調的老師在手機上逐一聽校。

## 拼音來源

數字拼音依教育部《臺灣客家語常用詞辭典》[開放資料整理版](https://github.com/g0v/moedict-data-hakka) 的 0～9 單字詞條收錄，採用原讀音與上標調值。辭典本文著作權屬教育部，依[創用 CC 姓名標示－禁止改作 3.0 臺灣](https://creativecommons.org/licenses/by-nd/3.0/tw/)授權。原資料的 JSON 編排由唐鳳及 Pierre Magistry 以 CC0 釋出。另參照[教育部臺灣客語辭典](https://hakkadict.moe.edu.tw/)核對可查得的單字詞條及「山、水、田」。網站只連到外部辭典，不打包辭典的語音。

| 數字 | 中文 | 四縣腔 | 海陸腔 |
| --- | --- | --- | --- |
| 0 | 零 | lang¹¹ | lang⁵⁵ |
| 1 | 一 | id² | rhid⁵ |
| 2 | 二 | ngi⁵⁵ | ngi³³ |
| 3 | 三 | sam²⁴ | sam⁵³ |
| 4 | 四 | xi⁵⁵ | si¹¹ |
| 5 | 五 | ng³¹ | ng²⁴ |
| 6 | 六 | liug² | liug⁵ |
| 7 | 七 | qid² | cid⁵ |
| 8 | 八 | bad² | bad⁵ |
| 9 | 九 | giu³¹ | giu²⁴ |

上標數字表示聲調高低。此處「二」使用數字序列讀法，不代替量詞前的「兩」。沒有站內錄音時，0 和 8 可查[客語萌典](https://www.moedict.tw/:%E9%9B%B6)，其餘數字可前往教育部詞條，自行選擇腔調和喇叭。外部網站需要網路連線。

## 設定聯絡方式

在 `js/content.js` 將 `contactEmail` 的空字串換成品牌實際收件信箱。表單檢查必填、空白及電子信箱格式後產生草稿。設定收件信箱才會顯示「開啟郵件程式」，由使用者在自己的郵件程式確認並寄出。未設定郵件程式時仍能複製或下載文字檔。沒有代寄信件的後端，也不會顯示虛假的送達訊息。

表單由成人填寫，資料只用於當前草稿，不寫入網站儲存空間。網站在瀏覽器本機以 `shike.chime`、`shike.accent`、`shike.finished` 保存音效、腔調及過關編號。清除該網站的本機儲存空間可重設紀錄。

## 測試與上線檢查

已用 Chromium 自動化測試 320～1920 像素間 26 種寬度，檢查六頁及導覽。另以 1366 像素滑鼠與 390 像素模擬觸控走完整個三關流程。發布前可依下列方式複測。

- 從首頁進入三個入口，確認桌機導覽和手機選單可以到達六頁。繪本能翻頁，圖鑑可以點選和關閉。
- 開啟 3 號四縣腔網址，確認是 sam²⁴。切換海陸腔後應為 sam⁵³。0 的上一張是 9。以另一部裝置掃描正式網址的 QR Code。
- 每關先選一個錯誤答案，查看提示後改選正確答案，完成五題。確認小苗、下一關、再玩一次、返回地圖和重新整理後的紀錄。
- 表單測試空白、錯誤信箱、有效資料和草稿下載。使用正式收件信箱進行端對端寄信測試。
- 播放程式曾用暫時的靜音樣本測試載入、停止、切換與檔案缺失。實體 NFC 標籤、真機相容性、正式客語錄音、實拍商品圖與收件服務仍需在正式環境驗收。

## 其他授權

字型採 SIL Open Font License，授權附於 `assets/fonts/`。QR Code 使用 Kazuhiko Arase 的 qrcode-generator 1.4.4，為本機原生 JavaScript 檔，MIT 授權附於 `js/vendor/LICENSE.txt`。本專案其餘互動功能不依賴前端框架。
