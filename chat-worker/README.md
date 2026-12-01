# MLA website assistant (chat bot) — back end

This folder is **not published** on mlabwp.com.pk (`_config.yml` excludes it). It holds the small
Cloudflare Worker that the website's chat button (`/mla-chat.js`) talks to.

## How it works
1. A visitor types a question in the chat box (English or Urdu).
2. `/mla-chat.js` sends the conversation to this Worker.
3. The Worker picks the 6 most relevant passages **from the MLA website's own pages** (`kb.json`)
   and asks Claude to answer only from them, as general information, under the rules in `worker.js`
   (no legal advice on the visitor's own case, no outcome promises, no invented citations,
   Advocate High Court only, fees discussed at consultation).
4. "Book a consultation" opens WhatsApp (+92 333 362 1111) with the visitor's name, phone, city and
   case type already typed. Nothing is stored on the website or in the Worker.

Until the Worker is deployed and its address is put in `/mla-chat.js` (`CHAT_API`), the chat box
works in **guided mode**: buttons for practice areas, office hours, location and booking, with no AI.

## One-time setup (owner approval needed: paid service + Cloudflare)
1. **Anthropic API key**: create one at https://console.anthropic.com (Settings → API keys), add a
   small prepaid credit, and set a monthly spend limit (e.g. USD 10).
2. **Deploy the Worker** from a computer with Node.js:
   ```bash
   cd chat-worker
   npx wrangler login                              # sign in with the MLA Cloudflare account
   npx wrangler secret put ANTHROPIC_API_KEY       # paste the key when asked; it is never stored in GitHub
   npx wrangler deploy                             # prints the address, e.g. https://mla-chat.<name>.workers.dev
   ```
3. Put that address in `/mla-chat.js`:  `var CHAT_API = 'https://mla-chat.<name>.workers.dev';`
   and merge the change. The chat box switches from guided mode to AI answers.
4. Recommended: Cloudflare dashboard → Security → WAF → Rate limiting rule for the Worker
   (e.g. 30 requests per 10 minutes per IP) as a hard cap against abuse.

## After website content changes
The bot only knows what the site says. After new guides/FAQs are merged:
```bash
python3 chat-worker/build_kb.py && (cd chat-worker && npx wrangler deploy)
```

## Cost (rough)
Each answer sends about 3,000–4,000 words of site text plus the conversation to a Haiku-class model,
so a few hundred chats a month should cost only a few US dollars. The spend limit in step 1 caps it.

## Safety
- Never commit the API key. This repository is public.
- The Worker only accepts requests from mlabwp.com.pk (and localhost:8000 for testing).
- Visitors are told not to type CNIC numbers, FIR details or other confidential facts.
