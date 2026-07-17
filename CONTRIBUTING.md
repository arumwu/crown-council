# 參與 Crown Council 開發

謝謝你協助 Crown Council 讓複雜決策變得更嚴謹、更能採取行動。

## 提交 Pull Request 前

1. 維持單一歐洲皇家樞密院世界觀，不重新加入其他朝廷或雙世界入口。
2. 保留原專案的 MIT 著作權與 permission notice。
3. 未經明確安全審查與使用者效益說明，不得加入 API key 代理、金鑰蒐集或追蹤分析。
4. Demo 必須在沒有網路請求與 API key 的情況下仍可完整使用。
5. 模型輸出必須以純文字或經安全處理的格式呈現，不得直接插入未清理的 HTML。
6. 新增或調整中文用語時，使用歐洲皇家樞密院詞彙，並同步檢查英文職銜與提示詞。
7. 測試鍵盤操作、窄版手機、減少動態效果，以及繁中與英文輸出。

## 本機開發

```bash
npm install
npm run dev
```

提交前請執行：

```bash
npm run build
npm test
```

Commit 請保持聚焦。Pull Request 需說明：使用者看得到的變更、隱私或安全影響，以及已完成的驗證。
