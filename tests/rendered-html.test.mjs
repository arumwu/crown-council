import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the Crown Council chamber", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Crown Council｜皇家樞密院 — A royal chronicle in six acts<\/title>/i);
  assert.match(html, /Crown Council/);
  assert.match(html, /一則王室提問/);
  assert.match(html, /六幕皇家紀事/);
  assert.match(html, /Meet the court · 人物卷宗/);
  assert.match(html, /不是一排可替換的模型按鈕/);
  assert.match(html, /Summon Council/);
  assert.match(html, /Murder mystery · 單人 AI 劇本殺/);
  assert.match(html, /Demo/);
  assert.match(html, /Council seated/);
  assert.match(html, /Crown tension/);
  assert.match(html, /Open Debate/);
  assert.doesNotMatch(html, /<footer\b|Joanna8521|github\.com\/Joanna8521/i);
  assert.doesNotMatch(html, /陛下|皇上|御前|御璽|天子|王朝|旨意|准奏|奏報/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("keeps key handling local and preserves third-party notices", async () => {
  const [page, readme, licence, notice, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../README.md", import.meta.url), "utf8"),
    readFile(new URL("../LICENSE", import.meta.url), "utf8"),
    readFile(new URL("../NOTICE", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /window\.localStorage/);
  assert.match(page, /api\.openai\.com/);
  assert.match(page, /api\.anthropic\.com/);
  assert.match(page, /generativelanguage\.googleapis\.com/);
  assert.match(page, /DEFAULT_GEMINI_MODEL = "gemini-3\.1-flash-lite"/);
  assert.match(page, /response\.status === 429/);
  assert.match(page, /GEMINI_FALLBACK_WINDOW_MS/);
  assert.match(page, /COUNCIL_SIGNAL_MARKER/);
  assert.match(page, /MAX_SCRIPT_ACTS = 6/);
  assert.match(page, /INNER_ASIDE_MARKER/);
  assert.match(page, /Court Aside · 內心戲/);
  assert.match(page, /buildSessionScript/);
  assert.match(page, /endReign/);
  assert.match(page, /createMysteryCase/);
  assert.match(page, /createMysteryRuntime/);
  assert.match(page, /mysteryPublicContext/);
  assert.match(page, /mysteryGameMasterContext/);
  assert.match(page, /agentMemoryContext/);
  assert.match(page, /demoMysteryLens/);
  assert.match(page, /MysteryCaseFile/);
  assert.match(page, /MysteryVerdict/);
  assert.match(page, /Chronicle of the Royal House · 皇家紀事/);
  assert.match(page, /drawDynastyMural/);
  assert.match(page, /Paint royal fresco/);
  assert.match(page, /CHARACTER_DOSSIERS/);
  assert.match(page, /CourtDossiers/);
  assert.match(page, /sealed first-round opinion/);
  assert.match(page, /createDecreePng/);
  assert.match(page, /navigator\.canShare/);
  assert.doesNotMatch(page, /dangerouslySetInnerHTML/);
  assert.doesNotMatch(page, /Joanna8521|github\.com\/Joanna8521/i);
  assert.doesNotMatch(page, /陛下|皇上|御前|御璽|天子|王朝|旨意|准奏|奏報/);
  assert.doesNotMatch(readme, /Joanna8521|github\.com\/Joanna8521/i);
  assert.doesNotMatch(readme, /陛下|皇上|御前|御璽|天子|王朝|旨意|准奏|奏報/);
  assert.match(readme, /一個瀏覽器分頁就是一次王室議程或一宗案件/);
  assert.match(readme, /私密性邊界/);
  assert.match(readme, /Google AI Studio/);
  assert.match(readme, /歐洲濕壁畫/);
  assert.match(readme, /LICENSE/);
  assert.match(readme, /NOTICE/);
  assert.match(licence, /Copyright \(c\) 2026 JWang/);
  assert.match(notice, /Original code and (?:selected\s+)?portrait assets/);
  assert.match(packageJson, /"name": "crown-council"/);
});
