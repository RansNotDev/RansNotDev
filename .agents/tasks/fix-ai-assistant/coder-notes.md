# fix-ai-assistant coder notes

## Checked first
`git status`/`git diff`: the earlier cleanup did NOT break the assistant. Chat.jsx, Chat.css, NotDevSprite, services/ai.js and api/chat.js are untouched by it, and Chat imports no deleted Loader or icon. The Cursor.jsx badge text "Ask AI" for `.chat-fab` still works.

## Ran
- `npx vite build`: passes (before and after fixes).
- Vite dev server on port 5199 + Edge via playwright-core (installed in C:\Temp\pw, outside the repo).
- Real `POST /api/chat`: HTTP 200, handler works, but every provider failed (see below), so the degraded "high traffic" message came back.
- UI with mocked /api/chat: dark/light desktop (1280x800) and mobile (390x780): FAB opens window, message sends, markdown (bold, bullets, link, code) renders, window fits viewport, theme colours correct. Mocked 500 JSON and 502 HTML: error bubble shown, no crash.
- After fixes: Footer `open-notdev-ai` event twice, second request carried the history (2 items); closed window visibility hidden; Escape closes.

## Defects and fixes
1. `src/components/Chat.jsx`: the `open-notdev-ai` listener (used by Footer "Ask AI") captured a stale `handleSend`, so the second query was sent with old/empty history. Fix: call the latest handler through a ref, register the listener once.
2. `src/components/Chat.css`: `.chat-window{display:flex}` overrides the `hidden` attribute, so the closed (opacity 0) chat stayed focusable and exposed to screen readers. Fix: `visibility:hidden` when closed, delayed so the fade-out still plays; `visible` when open.

## Not code defects: provider accounts (from server logs, key values not shown)
- GEMINI_API_KEY: HTTP 503 "high demand" (temporary, Google side). The only provider otherwise alive.
- MISTRAL_API_KEY: 402 subscription needed / 429 rate limit.
- OPENROUTER_API_KEY: 404 "0 endpoints match your guardrail/data policy" (change OpenRouter privacy settings, or set OPENROUTER_MODEL to a specific free model).
- HF_API_KEY: 402 needs pre-paid credits.
- XAI_API_KEY: 403 no credits.
- KIMI_API_KEY: 429 account suspended, insufficient balance.
- DEEPINFRA_API_KEY: 402 needs balance.
- GROQ_API_KEY is not in .env (provider skipped). A free key from console.groq.com would likely restore replies.

## User must supply
A working provider: top up/enable one above, or add GROQ_API_KEY (and set the same vars in Vercel for production). No values were invented. Until then the chat shows the fallback "high traffic" message.
