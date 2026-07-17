# Crown Council｜皇家樞密院

**以多家 AI 模型組成的歐洲皇家樞密院決策系統。**

把一個難以獨自判斷的問題呈進皇家議政廳。不同職責的議會成員會依序分析、互相反駁，最後由皇家編年史官整理成可帶走的《皇家議政紀錄》，留下明確裁決、條件與下一步行動。

[線上體驗](https://crown-council.arum-wu.chatgpt.site) · [English README](README.en.md)

![Crown Council 皇家樞密院](public/og.png)

## 這個專案是什麼？

Crown Council 不是只會附和使用者的單一聊天機器人。它把同一個問題交給多個立場不同的角色：有人負責策略、有人守住預算、有人找法律風險、有人模擬對手攻擊，也有人專門拆穿集體盲點。

目前版本已統一為**純歐洲皇室世界觀**。角色名稱、介面、提示詞、流程、視覺與輸出紀錄都已重新整理為歐洲皇家樞密院系統。

## 主要功能

| 功能 | 說明 |
| --- | --- |
| 零金鑰 Demo | 不設定 API key 也能完整體驗議會發言與皇家議政紀錄。 |
| Live AI | 直接串流使用 OpenAI、Anthropic Claude 或 Google Gemini。 |
| 自選議會 | 每次可召集最多六位成員，控制分析角度、等待時間與 API 成本。 |
| 盲審陳詞 | 第一輪意見彼此密封，避免先發言者帶動其餘角色。 |
| 公開交鋒 | 可讓歧見最深的兩席進行第二輪答辯；Live AI 最多追加兩次請求。 |
| 活的議政桌 | 發言席會點亮燭火，並以支持、有條件與反對標示議會陣營。 |
| 王冠分歧儀表 | 即時整理支持度、信心、風險、可逆性與議會緊張程度。 |
| 宮廷勢力介入 | 可選擇讓王太后、王室伴侶、皇家寵臣或掌璽大臣從帷幕後介入。 |
| 代為裁決 | 使用「由護國公代為裁決」，直接取得附帶條件與退出機制的結論。 |
| 雙語議政 | 支援繁體中文與英文輸出。 |
| 皇家議政紀錄 | 自動彙整御前議題、各方主張、衝突點、皇家裁決與首要行動。 |
| 御璽裁決 | 使用者可選擇准奏、修訂、駁回或暫緩，下載或分享皇家法令圖片。 |
| 響應式介面 | 桌面、平板與手機都能操作，並支援鍵盤與減少動態效果偏好。 |

## 議會角色

| 英文職銜 | 中文職銜 | 現代決策職責 |
| --- | --- | --- |
| Lord Chancellor | 皇家大法官 | 全局策略、拆解問題、定義真正需要裁決之處 |
| Lord High Treasurer | 國庫大臣 | 預算、報酬、現金風險與停損線 |
| Marshal of the Realm | 王國統帥 | 競爭態勢、進場順序與速度優勢 |
| Royal Spymaster | 皇家密探總管 | 紅隊推演、隱藏假設與攻擊面 |
| Lord Chief Justice | 首席大法官 | 法律、契約、隱私、資安與責任歸屬 |
| Master of Royal Works | 皇家工程總監 | 技術可行性、依賴項目與最小驗證版本 |
| Lord Chamberlain | 宮務大臣 | 品牌信任、對外敘事與使用體驗 |
| Royal Envoy | 皇家外交大臣 | 利害關係人、盟友、反對者與協商條件 |
| Court Jester | 宮廷弄臣 | 反方顧問、拆穿自滿與集體盲點 |
| Astronomer Royal | 皇家天文官 | 趨勢、時機與週期判讀；占星語氣僅供娛樂 |
| Lord Protector | 護國公 | 在使用者授權後代為提出直接裁決 |
| Royal Chronicler | 皇家編年史官 | 整理完整議政過程並寫成皇家議政紀錄 |

### 宮廷勢力

- **Queen Mother／王太后**：從王室名譽、治理與退路審查決策。
- **Royal Consort／王室伴侶**：補上健康、家庭、團隊負荷與人的代價。
- **Royal Favourite／皇家寵臣**：刻意極端附和，讓使用者看見回音室的危險。
- **Lord Privy Seal／掌璽大臣**：示範壞消息如何被過度美化與過濾。

## 一次議政如何進行？

1. 選擇 **Demo** 或 **Live AI**。
2. 選擇 AI 供應商、輸出語言與要召集的議會成員。
3. 在 **Royal Question／御前議題** 輸入需要裁決的問題。
4. 成員先進行彼此看不見的 **Blind Counsel／盲審陳詞**。
5. 若啟用 **Open Debate／公開交鋒**，歧見最深的兩席會進行第二輪答辯。
6. 若啟用 **Court Intrigue／宮廷勢力介入**，會有一位宮廷角色額外進言。
7. **Royal Chronicler／皇家編年史官** 將全部內容整理為皇家議政紀錄。
8. 由使用者選擇准奏、修訂、駁回或暫緩，再加蓋御璽並下載或分享皇家法令。

若只想快速得到一個有條件的裁決，可選擇 **Rule in My Stead／由護國公代為裁決**。

## Demo 與 Live AI

### Demo 模式

- 完全不需要 API key。
- 不會呼叫外部 AI 服務。
- 會模擬角色依序發言、衝突與最終紀錄。
- 適合先確認產品流程、視覺與角色分工。

### Live AI 模式

- 支援 OpenAI、Anthropic 與 Google Gemini。
- 每位發言成員各使用一次模型請求，皇家編年史官再使用一次；開啟公開交鋒時最多再增加兩次。
- 回應會以串流方式逐步顯示。
- 可在「Royal Keys／皇家金鑰」中自行修改模型 ID。

目前預設模型：

- OpenAI：`gpt-5-mini`
- Anthropic：`claude-sonnet-4-6`
- Google：`gemini-3.1-flash-lite`（預設；暫時性錯誤會自動重試）

模型是否可用、帳號權限、價格與瀏覽器政策，以各供應商當下規則為準。

## 免費申請 Google Gemini API key

在本專案支援的三家供應商中，Google Gemini 目前是最適合零成本開始試玩的選項。Google 官方提供 **Gemini Developer API Free Tier**，而本專案預設的 `gemini-3.1-flash-lite` 也列有免費層；但免費資格、可用地區、速率限制與每日額度會依帳號、專案及 Google 當下政策而異，並不代表永久或無限免費。

申請與設定方式：

1. 開啟 [Google AI Studio 的 API Keys 頁面](https://aistudio.google.com/apikey)，登入 Google 帳號並接受服務條款。
2. 初次使用者可能會由 AI Studio 自動建立預設專案與 API key；若沒有，請選擇 **Create API key**，再建立或選取一個 Google Cloud 專案。
3. 複製新產生的 key。它通常以 `AIza` 開頭，請把它當成密碼保管。
4. 開啟 [Crown Council 線上站](https://crown-council.arum-wu.chatgpt.site)，點選右上角 **Royal Keys／皇家金鑰**。
5. 在 **Google Gemini** 欄位貼上 key，模型保留為 `gemini-3.1-flash-lite`，再按 **Seal & save**。
6. 回到議政廳，選擇 **Live AI** 與 **Google**，即可召集議會。

使用免費層前請注意：

- Crown Council 每位議會成員會各送出一次模型請求，皇家編年史官還會再送出一次，公開交鋒最多增加兩次；想節省額度時，請減少召集人數或關閉 **Open Debate**。
- 遇到 `429` 或 `503` 時，程式會自動重試暫時性錯誤；若免費額度已用完或服務仍在高峰，仍需稍後再試。
- 依 [Google 官方定價說明](https://ai.google.dev/gemini-api/docs/pricing)，免費層提交的內容可能被用於改善 Google 產品。請勿輸入客戶資料、商業機密、個資或其他敏感資訊。
- 速率與每日額度請以 [Google AI Studio 顯示的目前限制](https://ai.google.dev/gemini-api/docs/rate-limits) 為準。
- Google 的 [API key 安全指引](https://ai.google.dev/gemini-api/docs/api-key) 建議不要在正式的前端應用程式中暴露長期金鑰。本站的 BYOK 模式適合個人試玩；請使用獨立、低風險的 key，勿公開分享，若疑似外洩請立即撤銷並重建。

## API key 與隱私

Live AI 使用的 API key 只儲存在目前瀏覽器的 `localStorage`，並由瀏覽器直接送往使用者選擇的官方模型供應商。本專案沒有接收、代理或保存金鑰的自有伺服器端點。

請注意：瀏覽器儲存不是硬體級保險箱。建議使用有限額或受限制的 API key，不要把金鑰提交到 Git、Issue、截圖或診斷紀錄；使用共用裝置後，請在「皇家金鑰」中清除資料。

模型輸出以純文字方式呈現，不使用未經清理的 HTML。

## 在本機執行

需求：Node.js 22.13 以上版本。

```bash
npm install
npm run dev
```

開啟開發伺服器顯示的本機網址。正式建置與測試：

```bash
npm run build
npm test
```

## 專案結構

- `app/page.tsx`：議會角色、Demo 引擎、三家模型的瀏覽器串流與互動流程。
- `app/globals.css`：歐洲皇室視覺系統、響應式版面與無障礙動態設定。
- `app/layout.tsx`：網站標題、雙語說明、社群分享資訊與圖示。
- `public/avatars/`：歐洲皇室議會角色肖像。
- `public/og.png`：GitHub 與社群分享用的 Crown Council 主視覺。
- `.openai/hosting.json`：Codex Sites 所需的非機密部署設定。
- `tests/rendered-html.test.mjs`：成品輸出、金鑰路徑與開源歸屬檢查。

本專案不需要資料庫、帳號系統或自有 AI 代理伺服器。

## 開源來源與授權

Crown Council 以 MIT License 開源。第三方程式與素材的著作權、授權聲明及來源已依法保留在 [LICENSE](LICENSE) 與 [NOTICE](NOTICE)。本版本新增與重製的範圍包括：

- 單一歐洲皇家樞密院世界觀；
- 全新的響應式互動介面；
- 無金鑰 Demo 引擎；
- 繁中與英文議政輸出；
- 安全的純文字模型輸出；
- Codex Sites 建置與部署結構；
- 測試、CI、貢獻規範與安全政策。

## 貢獻與安全回報

- 開始修改前請閱讀 [CONTRIBUTING.md](CONTRIBUTING.md)。
- 安全問題請依 [SECURITY.md](SECURITY.md) 私下回報，不要在公開 Issue 貼出金鑰或漏洞細節。

## 授權

MIT，詳見 [LICENSE](LICENSE)。
