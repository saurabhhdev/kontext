# Kontext — Portable AI Conversation Context

Kontext converts public AI conversation share links (ChatGPT and Claude) or manually pasted conversations into clean, structured, continuation-ready context that you can copy or download as Markdown and JSON.

## Features
- **Landing page (`/`)**: Hero composition, interactive 3-step workflow (`01 Paste link`, `02 Export`, `03 Continue`), and 7-point overview of what context is preserved.
- **Import workspace (`/import`)**:
  - Public share-link validation (HTTPS-only, explicit ChatGPT/Claude allowlist, private-IP/SSRF protection).
  - Server-side bounded fetching (10s timeout, 2 MB limit, safe redirect checks) and platform-specific adapters.
  - Manual paste fallback when a platform blocks automated fetching or requires client-side rendering.
  - Explicit user consent disclosure before sending conversation text to the configured model.
  - Zod-validated structured context (`project`, `goal`, `requirements`, `decisions`, `constraints`, `currentState`, `openQuestions`, `nextSteps`).
  - Export actions: **Copy Markdown**, **Copy JSON**, **Download Markdown**, **Download JSON**, plus **Reset**.

## Tech Stack
- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4
- Zod for input/output validation
- Cheerio for server-side HTML extraction
- Bun / Node.js runtime

## Getting Started

1. **Install dependencies**
   ```bash
   bun install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   By default, `LLM_PROVIDER=mock` runs locally without external API calls and clearly labels generated output as `MOCK MODE (LOCAL)`. To use a live model, set `LLM_PROVIDER` to `openai`, `anthropic`, or `gemini` and provide the corresponding server-side API key (`OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, or `GEMINI_API_KEY`).

3. **Run the development server**
   ```bash
   bun run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Scripts & Testing
- **Typecheck**: `bun run typecheck`
- **Lint**: `bun run lint`
- **Unit & Integration Tests**: `bun test tests/unit tests/integration`
- **Production Build**: `bun run build`
- **Playwright E2E Tests**: `bun run test:e2e` (requires Playwright Chromium browser installed)

## Privacy & Security Behavior
- No database or account system in v1; imported conversations and generated context live only in browser memory and clear on Reset or reload.
- Conversation contents are not logged on the server.
- External AI processing requires explicit user consent in the UI before calling `/api/generate`.
- API keys are strictly server-side (`process.env`).

## Supported Platforms & Known Limitations (v1)
- Supports public `https://chatgpt.com/share/...`, `https://chat.openai.com/share/...`, and `https://claude.ai/share/...` URLs.
- ChatGPT and Claude may intermittently block automated server-side fetches with Cloudflare or bot-protection challenges, or render content purely client-side. When that happens, Kontext automatically surfaces the **Manual paste fallback** so you can still extract and export context.

## Deployment (Vercel)
1. Push this repository to GitHub.
2. Import the project in Vercel.
3. Add your chosen `LLM_PROVIDER` and API key environment variables in the Vercel dashboard (never prefix secret keys with `NEXT_PUBLIC_`).
4. Deploy.
