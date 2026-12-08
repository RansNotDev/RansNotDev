# timeout-fix notes
## Where the message comes from
`src/services/ai.js` aborts the fetch after 16000 ms and throws "The assistant took too long to respond. Please try again."
## Root cause
Timeouts were inconsistent: server generation budget 18 s (api/chat.js) > client abort 16 s > Vercel maxDuration 15 s (vercel.json). Providers are tried one after another (5 s+ per hung provider, 7.5 s cap), then an "emergency" second pass re-tried the first four, including ones that failed with permanent account errors (402/403/404). When any provider hangs or is slow, the total passes 15-16 s and the client shows the timeout text (or Vercel returns 504) before the server's own fallback reply.
## Fix
- api/chat.js: GENERATION_BUDGET_MS 18000 -> 11000, PROVIDER_TIMEOUT_MS 7500 -> 5000.
- Permanent errors (401/402/403/404) put the provider on a 30 min circuit-breaker (skipped on later requests, and not reset by the emergency pass). Rate limit keeps 45 s cooldown. Timeouts, network errors and 5xx get a 20 s cooldown.
- src/services/ai.js: client abort 16000 -> 14000 ms (11 s server < 14 s client < 15 s Vercel... server budget is the lowest, so the handler always answers first).
- Provider order unchanged (Gemini first). Not changed: it is the user's decision.
## Measurements (node harness calling the handler directly, real provider keys from .env; temp harness deleted)
Real providers (all failing for account reasons), 4 sequential requests:
- before: 4156, 1436, 1396, 1169 ms
- after: 7949 (cold first request: TLS to each provider), 87, 129, 89 ms (circuit breaker skips dead providers)
Worst case, every provider hangs (fetch stubbed to wait for abort), sequential requests:
- before: 18005, 18014 ms -> exceeds the 16 s client timeout, user sees "took too long"
- after: 11013, 11016, 11021, 11006 ms -> inside the 14 s client and 15 s Vercel limits, user gets the fallback message
Note: the first real request is network-bound; the dev-server run was polluted by leftover vite processes, so the harness numbers are the reliable ones.
## Build
`npx vite build`: passes.
## User must supply
A working provider. Currently dead: Mistral (402 needs subscription), OpenRouter (404 privacy/guardrail settings or set OPENROUTER_MODEL), HF_API_KEY (402 credits), XAI_API_KEY (403 credits), KIMI_API_KEY (429 balance), DEEPINFRA_API_KEY (402 balance), Gemini (503/429 high demand/quota, temporary). GROQ_API_KEY is unset: a free key from console.groq.com is the quickest fix. Set the same vars in Vercel.
Not committed, per instructions.
