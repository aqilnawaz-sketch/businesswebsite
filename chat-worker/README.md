# MLA website assistant (chat bot) — back end (FREE)

This folder is **not published** on mlabwp.com.pk (`_config.yml` excludes it). It holds the small
Cloudflare Worker that the website's chat box (`/mla-chat.js`) talks to.

**Owner rule (1 Dec 2026): free services only.** The bot runs on the Cloudflare **Workers Free** plan
with **Workers AI** (free allowance: 10,000 Neurons a day). On the free plan Cloudflare cannot charge;
when the day's allowance runs out, the chat box tells visitors to call or WhatsApp, and it starts
again the next day (reset 00:00 UTC = 5:00 AM Pakistan time). No API key and no payment card.
Do **not** upgrade to Workers Paid for this bot.

## How it works
1. A visitor types a question in the chat box (English or Urdu).
2. `/mla-chat.js` sends the conversation to this Worker.
3. The Worker picks the 4 most relevant passages **from the MLA website's own pages** (`kb.json`)
   and asks the AI model to answer only from them, as general information, under the rules in `worker.js`
   (no legal advice on the visitor's own case, no outcome promises, no invented citations,
   Advocate High Court only, fees discussed at consultation).
4. "Book a consultation" opens WhatsApp (+92 333 362 1111) with the visitor's details typed in.
   Nothing is stored on the website or in the Worker.

Until the Worker's address is put in `/mla-chat.js` (`CHAT_API`), the chat box works in
**guided mode** (buttons only, no AI).

## Current setup (2 Dec 2026)
The Worker `mla-chat` (https://chat.mlabwp.com.pk; workers.dev address switched off; Cloudflare rate-limiting rule "Chat bot limit": 8 requests per 10 s per IP, block 10 s) is connected to this repository through Cloudflare **Workers Builds**: root directory `chat-worker`, deploy command `npx wrangler deploy`, production branch `main`. Every merge to main redeploys it automatically; nothing needs pasting. After new guides/FAQs, run `python3 chat-worker/build_kb.py` in the same pull request so the bot learns them.

## Old manual setup (not needed any more)
1. Sign in at https://dash.cloudflare.com with the MLA Cloudflare account (aqilnawaz@gmail.com).
2. **Workers & Pages → Create → Create Worker** (start from "Hello World"). Name it `mla-chat` → **Deploy**.
3. **Edit code**: delete everything in `worker.js`, paste the whole of `dist/mla-chat-worker.js`
   (one file, about 370 KB) → **Deploy**.
4. Worker **Settings → Bindings → Add → Workers AI**, variable name `AI` → save / deploy.
5. Copy the Worker address shown on its page (e.g. `https://mla-chat.<name>.workers.dev`) and send it
   to Claude, who puts it in `CHAT_API` in `/mla-chat.js` through a pull request.

(Alternative with Node.js: `cd chat-worker && npx wrangler login && npx wrangler deploy`.)

## After website content changes
The bot only knows what the site says. After new guides/FAQs are merged:
`python3 chat-worker/build_kb.py`, then paste the new `dist/mla-chat-worker.js` into the Worker again (step 3).

## Safety
- No secrets are needed or stored. This repository is public.
- The Worker only accepts requests from mlabwp.com.pk (and localhost:8000 for testing), max 20 questions per visitor per 10 minutes.
- Visitors are told not to type CNIC numbers, FIR details or other confidential facts.
