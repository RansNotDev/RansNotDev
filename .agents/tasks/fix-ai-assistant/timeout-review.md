# Timeout fix review
Verdict: APPROVED.

- Root cause (server budget 18 s > client abort 16 s > Vercel maxDuration 15 s) is confirmed in vercel.json and api/chat.js. The notes show it reproduced with a hang-stub harness (18.0 s before, 11.0 s after).
- Fix: budget 11 s, per-provider 5 s, client abort 14 s. The server now answers before both limits. Deadline use at api/chat.js lines 335-357 caps each call to the remaining budget.
- Circuit breaker: 401/402/403/404 are skipped for 30 min and not cleared by the emergency pass. Rate limits keep 45 s. Transient failures get 20 s. The emergency reset still covers non-permanent entries.
- Provider order is unchanged. Chat.jsx change (a ref for the open-event listener) is a small stale-closure fix inside the allowed file. Earlier cleanup, cursor and Chat.css changes are untouched by this diff.
- Evidence: before/after timings were recorded for real failing providers (4156 to 87 ms warm) and the all-hang case. Build (`npx vite build`) passed. No key values appear in the notes.
- Caveat, not a blocker: timings were measured by calling the handler directly, not over HTTP.
- User must supply: a working provider key, for example GROQ_API_KEY, set in Vercel too.
