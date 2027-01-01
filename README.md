# Bowwow 實驗室

小白 AndyShih 的 side project 作品集，網站在 **https://bowwow.tips** 。

買不到想要的 AI 裝置，那就自己做一個。這裡專門放下班後做的東西：故事、照片，還有實測數字。

| 頁面 | 內容 |
|---|---|
| [首頁](https://bowwow.tips/) | 現在在玩什麼 |
| [喵米輸入法](https://bowwow.tips/miaomi.html) | 自己的嘸蝦米輸入法，Mac 和 Windows 都能用，選字窗旁邊住了一隻貓娘 |
| [手錶和露西](https://bowwow.tips/watch.html) | ESP32 AI 手錶、掛在識別證旁的 AI 小員工 |
| [全息賽博魚缸](https://bowwow.tips/tank.html) | 不用換水的魚缸，還有一隻愛躺著的白海豹，和搬進方塊的初音 |
| [Stickbuddy](https://bowwow.tips/stickbuddy.html) | AI 要動手之前，先跳到小螢幕問我，搖一搖就是拒絕。Human-in-the-loop（HITL） |
| [Bowwow Portal](https://bowwow.tips/portal.html) | 書桌上的賽博龐克小城，家裡的 AI 有事，居民才會走出來 |
| [高鐵看板](https://bowwow.tips/deck.html) | 高鐵時刻、航班和 Mac 控制的桌面看板 |
| [GB10 換模型](https://bowwow.tips/gb10.html) | 本地 LLM 每一次換腦的紀錄 |
| [AI 小鎮和競技場](https://bowwow.tips/town.html) | AI 居民的生活，和模型寫 Bot 對打 |
| [花園守衛戰](https://bowwow.tips/garden.html) | 颱風天做出來的塔防遊戲 |
| [關於小白](https://bowwow.tips/about/) | 我是誰，和以前的部落格 |
| [還有這些](https://bowwow.tips/more.html) | AI 鬧鐘、桌面貓咪、戀愛小遊戲等其他小東西 |

## 更新方式

- 舊作品有進展，更新原本那一頁；全新的作品，開一頁新的，再從首頁連過去。
- 純 HTML，不用編譯。圖片放在 `images/`。
- 首頁是一條往回開的火車線：最新的作品排第一站，班表和季節段落都要加上。
- 作品頁的外觀在 `train.css`，像素風景和小火車在 `train.js`。季節寫在 `<body class="winter">`，可用 winter、autumn、summer、spring、past。
- 推到 `main`，GitHub Pages 就會自動更新網站。
- 各專案的程式放在自己的 repo，這裡只有網站。
