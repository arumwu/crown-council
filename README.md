# Crown Council｜皇家樞密院

一個歐洲皇室風格的多模型議政室。你不是只問一次問題，而是把一個決策演成一齣只存在目前分頁的宮廷劇：君主下旨、大臣分別陳詞、君主可以繼續追問，最後由皇家編年史官寫成王朝故事。

## 中文說明

### 這個網站怎麼玩

1. 先選擇大臣。每個職位從不同責任出發，例如國庫、策略、情報、法律、工程、外交或反方顧問。
2. 在「御前議題」輸入你真正想討論的事。沒有 API key 也可以先用 Demo 模式。
3. 每位大臣會先看到一段 **Court Aside／內心戲**：他猜測君主可能在害怕、尋找、試探或沒有說出口的事。這一段明確標示為「推測，不是事實」，不會假裝知道你的真實想法。
4. 大臣正式陳詞後，會留下該幕的「皇家議政紀錄」。你可以在輸入框繼續補充條件、回應大臣或改變方向，開啟下一幕。
5. 最多六幕。按下「結束王朝」，皇家編年史官會以整段劇本寫出一篇完整的虛構王朝故事。
6. 故事完成後可以按「繪製王朝壁畫」。它會在你的瀏覽器內把這次劇本畫成歐洲濕壁畫風格 PNG，可直接下載；不會再呼叫圖片模型，也不會增加圖片 API 費用。

### 一次對話就是一齣劇本

這個版本**不使用資料庫，也不儲存議政內容**。一個瀏覽器分頁就是一個王朝；重新整理、關閉分頁或開始新王朝後，劇本就結束。只有你自行輸入的 API key 會依瀏覽器機制保存在 `localStorage`，讓你下次不用重新貼上。

### Google Gemini 免費試用與 API key

Google 的 Gemini 通常是最方便先試玩的 Live AI 選項：

1. 前往 [Google AI Studio](https://aistudio.google.com/)，登入 Google 帳號。
2. 選擇 **Get API key**，建立或選擇一個 Google Cloud 專案，然後建立金鑰。
3. 回到 Crown Council，點右上角 **Royal Keys／皇家金鑰**，把 key 貼到 Google 欄位並儲存。
4. 切到 **Live AI**，Provider 選 Google；預設模型是 `gemini-3.1-flash-lite`。

免費額度、可用模型、區域、帳號資格與流量限制都由 Google 當下政策決定。若收到高需求或暫時不可用訊息，稍後再試；Crown Council 會對暫時性錯誤重試，並在品質模型忙碌時改用較可靠的預設模型。請只使用受限或低額度的 key，絕不要把 key 貼進 GitHub、Issue 或聊天室。

### API 成本與隱私

- Demo 模式完全在瀏覽器模擬，不需 key。
- Live AI 每一幕會為你選的每位大臣各發出一次模型請求；若開啟宮廷勢力或公開交鋒，會增加一到三次請求；每幕紀錄再增加一次。
- 「結束王朝」會多呼叫一次編年史官來寫故事；壁畫是本機 Canvas 繪製，沒有額外圖片模型呼叫。
- API key 由瀏覽器直接傳給你選擇的供應商。Crown Council 沒有接收、代理或儲存 key 的自有伺服器。

瀏覽器儲存很方便，但不是硬體級的安全隔離。共用電腦請在 Royal Keys 清除 key。

## Features

- A six-act, one-tab royal script: continue the council after each act instead of ending after one question.
- Clearly labelled speculative **Court Asides** before formal counsel, so character interpretation never masquerades as fact.
- Blind first-round counsel, optional Court Intrigue, and optional two-voice open debate.
- One Royal Chronicle per act, then a final literary dynasty story when the reign ends.
- A local, downloadable European-fresco-style dynasty mural generated from the completed script, with no image-model call.
- No-key Demo mode, plus direct browser streaming for OpenAI, Anthropic, and Google Gemini.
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

- `app/page.tsx` contains the council roles, in-browser model adapters, multi-act script engine, chronicler, and mural renderer.
- `app/globals.css` contains the responsive European royal visual system.
- `.openai/hosting.json` contains Codex Sites deployment metadata only.
- No database, authentication layer, or application-owned API service is required.

## Open-source provenance

Crown Council is released under the MIT License. Copyright, licence, and provenance notices for third-party code and assets are preserved in [LICENSE](LICENSE) and [NOTICE](NOTICE).

This release is intentionally a single European royal world. Its interface, interaction model, accessibility, demo engine, responsive layout, and Codex Sites runtime were rebuilt for Crown Council.

## Contributing and security

Read [CONTRIBUTING.md](CONTRIBUTING.md) before proposing a change. Please report security issues through the private process in [SECURITY.md](SECURITY.md), not through a public issue.

## Licence

MIT. See [LICENSE](LICENSE).
