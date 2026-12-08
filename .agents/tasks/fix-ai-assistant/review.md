Review: fix-ai-assistant

- Chat.jsx: the `open-notdev-ai` listener now calls `sendRef.current`. The ref is assigned each render, and `handleSend` is a hoisted function declaration, so the assignment at line 203 is safe. This fixes the stale-history bug. The coder's evidence shows the second request carried 2 history items.
- Chat.css: `visibility:hidden` with a delayed transition, and `visible` when open. This fixes the closed window staying focusable. The fade-out is preserved.
- Chat.jsx, Chat.css, services/ai.js and api/chat.js are not touched by the earlier cleanup, and the cursor-follow removal is not reverted.
- The remaining failures are provider account problems (credits, rate limits, a missing GROQ key). They are reported to the user. The diff shows no invented keys, and `.env` is gitignored.
- Verification: the coder recorded a vite build, real API call, and UI checks at desktop and mobile in dark and light, with mocked errors. This is sufficient.

No blockers.
