# Crown Council

**A European royal privy council powered by multiple AI models.**

Present one difficult decision. The Lord Chancellor, Treasurer, Spymaster, Jester, and other offices argue it from different duties. The Royal Chronicler then turns their disagreement into a written ruling with conditions and a first action.

[Live site](https://crown-council.arum-wu.chatgpt.site) · [繁體中文](README.md)

![Crown Council](public/og.png)

## What it includes

- A complete no-key Demo mode with staged council speeches and a Royal Chronicle.
- Live browser-to-provider streaming for OpenAI, Anthropic, and Google Gemini.
- A selectable roster spanning strategy, finance, competition, legal, technical, diplomatic, red-team, and dissenting duties.
- Optional Court Intrigue voices that expose legacy pressure, human cost, flattery, and filtered truth.
- Traditional Chinese and English proceedings.
- A “Rule in My Stead” path where the Lord Protector issues a direct conditional ruling.
- Responsive desktop and mobile layouts.

This release is intentionally one European royal world. Its terminology, prompts, interaction model, responsive interface, Demo engine, and Codex Sites runtime were rebuilt for Crown Council.

## Run locally

Requirements: Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

Production validation:

```bash
npm run build
npm test
```

## Royal Keys and privacy

Demo mode needs no API key and makes no external AI request.

For Live AI, open **Royal Keys** and enter a key for the provider you want to use. Keys are stored only in that browser’s `localStorage` and are sent directly to the selected provider. Crown Council has no server endpoint that receives or proxies provider keys.

Browser storage is convenient, not a hardware security boundary. Use restricted or low-spend keys, never commit them, and clear them on shared devices. Model output is rendered as text; the application does not use unsanitized HTML rendering.

Default model IDs can be edited in Royal Keys:

- OpenAI: `gpt-5-mini`
- Anthropic: `claude-sonnet-4-6`
- Google: `gemini-3.1-flash-lite` (default; transient errors retry automatically)

Provider availability, browser policies, model access, and pricing remain subject to each provider’s current terms.

## Project shape

- `app/page.tsx` contains the council roster, Demo engine, browser streaming adapters, and interactive chamber.
- `app/globals.css` contains the responsive royal visual system.
- `app/layout.tsx` contains metadata and social sharing configuration.
- `.openai/hosting.json` contains non-secret Codex Sites deployment metadata.
- No database, authentication layer, or application-owned AI proxy is required.

## Open-source provenance

Crown Council is released under the MIT License. Copyright, licence, and provenance notices for third-party code and assets are preserved in [LICENSE](LICENSE) and [NOTICE](NOTICE).

## Contributing and security

Read [CONTRIBUTING.md](CONTRIBUTING.md) before proposing a change. Report security issues through the private process in [SECURITY.md](SECURITY.md), not through a public issue.

## Licence

MIT. See [LICENSE](LICENSE).
