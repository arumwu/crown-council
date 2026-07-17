# Crown Council｜皇家樞密院

一個以歐洲王室為舞台的多模型議會與互動推理遊戲。你扮演君主，讓各個有獨立職責與記憶的角色推理、爭論、隱瞞與回應；最後由皇家編年史官將這次分頁內的故事寫成皇家紀事或案件卷宗。

## 中文說明

### 兩種玩法

#### 王室議會

1. 選擇議會角色。每個職位從不同責任出發，例如國庫、策略、情報、法律、工程、外交或反方顧問。
2. 在「王室議題」提出真正困難的決定。
3. 每位角色會先顯示一段 **Court Aside／內心戲**。它永遠標示為「推測，不是事實」，不會假裝知道君主真正的想法。
4. 你可以繼續追問、追加條件，讓故事最多推進六幕。
5. 結束時，皇家編年史官會把整段對話寫成一篇完整的皇家紀事；也可以在瀏覽器本機繪製一張歐洲濕壁畫風格的皇家壁畫 PNG。

#### 單人 AI 劇本殺

從首頁的 **Mystery Case／隨機開案** 進入。每次案件都會在瀏覽器本機重新組合：

- 場景、受害者與失物
- 五名嫌疑人、真正犯人與替罪羊
- 作案手法、錯置時間線與六份可檢視證物
- 每位角色的私有目標、私有知識與後續記憶

先翻閱證物、讓議會推理、追問矛盾，再選定一名嫌疑人提交最終指認。結案後會揭露真相，並生成皇家案件卷宗與壁畫。

### 不是一個人扮演所有人

Live AI 的劇本殺使用三層角色分工：

```text
皇家編年史官／全線主持人
  ├── 保存完整真相、公開時間線與案件節奏
  └── 不代寫其他角色的台詞

每位角色的私有 session
  ├── 僅讀取公開事件、自己的任務與自己的記憶
  ├── 看不到其他角色的私密資料
  └── 獨立發言、誤判、懷疑或隱瞞
```

每幕結束後，主持人只接收公開結果與角色行動來整理案件紀錄、推進時間線和解鎖新證物。這避免角色因為共用完整提示詞而偷偷知道別人的秘密。

### 私密性邊界

目前是無後端、單一分頁版本：角色的私有 session 會在瀏覽器記憶體中隔離並分別送進各自的模型請求，但懂得使用瀏覽器開發工具的人仍能檢視前端資料。因此這是**角色推理邊界**，不是對玩家的密碼學保密。

若未來要做真正多人、每位玩家都無法讀取他人秘密的劇本殺，主持人與案件真相必須搬到伺服器端 session（可不使用長期資料庫），由伺服器只發給每個玩家應得的資訊。

### Demo、Live AI 與費用

- **Demo** 完全在瀏覽器執行，不需要 API key，也不會消耗額度。它使用本機劇本引擎，會依新案件的隨機結構自動產生角色推理、內心戲、交鋒、案件紀錄和結案故事；不是固定台詞輪播。
- **Live AI** 會讓每位出場角色獨立呼叫模型，因此更有角色延續性，但會消耗你所選供應商的 API 額度。
- 一幕 Live AI 至少包含每位出場角色各一次請求與主持人一次案件紀錄；開啟帷幕介入與公開交鋒會再增加請求。多角色劇本殺刻意以真實角色獨立思考換取較高成本。
- 壁畫一律以瀏覽器 Canvas 本機繪製，不呼叫圖片模型。

### Google Gemini 免費試用與 API key

Google 的 Gemini API 通常是最方便先試玩的 Live AI 選項：

1. 前往 [Google AI Studio](https://aistudio.google.com/)，登入 Google 帳號。
2. 選擇 **Get API key**，建立或選擇一個 Google Cloud 專案，再建立受限金鑰。
3. 回到 Crown Council，點右上角 **Royal Keys／皇家金鑰**，把 key 貼到 Google 欄位並儲存。
4. 切到 **Live AI**，Provider 選 Google；預設模型是 `gemini-3.1-flash-lite`。

Gemini 的 Free Tier、可用模型、區域、帳號資格與流量限制以 Google 當下政策為準。若看到高需求或暫時不可用訊息，稍後再試；Crown Council 會對暫時性錯誤重試，並在品質模型忙碌時回退到較可靠的預設模型。

Google 也提供 Gemini API OAuth，但它使用的是**使用者自己的 Google Cloud 專案與 API 配額**，不是 Google AI／Gemini 聊天訂閱額度。正式 OAuth 接入還需要 Cloud 專案、Generative Language API、OAuth consent screen、OAuth client 與已授權網域；公開靜態站不應假裝「登入 Google」就能挪用聊天訂閱。

同樣地，ChatGPT 與 Claude 的聊天訂閱不會支付這個網站的 API 請求；API 帳務是各自獨立的。

### 隱私與資料保存

這個版本**不使用資料庫，也不儲存劇本、案件或角色記憶**。一個瀏覽器分頁就是一次王室議程或一宗案件；重新整理、關閉分頁、開始新劇本或開新案件後，所有故事狀態都會消失。

你自行輸入的 API key 會依瀏覽器機制保存在 `localStorage`，方便下次使用；角色記憶與案件真相只留在目前分頁記憶體。共用電腦請在 **Royal Keys** 清除 key。

### 文本改編界線

互動式小說／劇本引擎只應使用你自創、取得授權或屬於公版的文本與世界觀。不可把仍受著作權保護的小說全文直接重演或公開發布成互動作品。

## Features

- A six-act, one-tab royal chronicle with continuing questions and consequences.
- Clearly labelled speculative **Court Asides**, so character interpretation never masquerades as fact.
- Blind first-round counsel, optional Court Intrigue, and optional two-voice open debate.
- A fresh, locally generated European royal murder mystery on every new case.
- A game-master / independent-role memory split for Live AI mystery play; no role receives another role's private packet.
- One Royal Chronicle or Case Record per act, then a final royal chronicle or casebook.
- A local, downloadable European-fresco-style royal mural generated from the completed script, with no image-model call.
- No-key procedural Demo mode, plus direct browser streaming for OpenAI, Anthropic, and Google Gemini.
- Traditional Chinese and English proceedings, responsive layouts, Royal Decree export, and share support.

## Run locally

Requirements: Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

For a production check:

```bash
npm run build
npm test
```

## Project shape

- `app/page.tsx` contains the court roles, random case generator, local role-memory harness, in-browser model adapters, multi-act script engine, chronicler, and mural renderer.
- `app/globals.css` contains the responsive European royal visual system.
- `.openai/hosting.json` contains Codex Sites deployment metadata only.
- No database or application-owned API service is required for Demo mode.

## Open-source provenance

Crown Council is released under the MIT License. Copyright, licence, and provenance notices for third-party code and assets are preserved in [LICENSE](LICENSE) and [NOTICE](NOTICE).

This release is intentionally a single European royal world. Its interface, interaction model, accessibility, demo engine, responsive layout, and Codex Sites runtime were rebuilt for Crown Council.

## Contributing and security

Read [CONTRIBUTING.md](CONTRIBUTING.md) before proposing a change. Please report security issues through the private process in [SECURITY.md](SECURITY.md), not through a public issue.

## Licence

MIT. See [LICENSE](LICENSE).
