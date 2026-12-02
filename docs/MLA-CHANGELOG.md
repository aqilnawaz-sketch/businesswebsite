# MLA Changelog

Newest first. Branch: `claude/hyperframes-repository-76fmfa`. Status key: **Completed** (in branch) · **Tested** · **Awaiting authorization** · **Not yet verified** (needs live site).

## 2026-12-02 — Chat bot fix: empty answers + Urdu phone number
- Live test after PR #66: the Worker answered 200 with an empty reply. Gemma 4 on Workers AI is a reasoning model (reasoning on by default) and used up max_tokens 450 before writing the answer. Now: max_tokens 2000 for Gemma, all known output shapes read, automatic fallback to `@cf/meta/llama-3.1-8b-instruct` if the answer is still empty, and a short log line on failure (no visitor text logged).
- Urdu: phone numbers kept left-to-right (Call button and answers).
- Note: reasoning tokens use more of the free daily allowance (10,000 Neurons), so fewer chats fit per day; when it runs out visitors are told to call/WhatsApp.

## 2026-12-02 — Chat bot: eye-catching AI icon + AI disclaimer (English / اردو) (owner request 2 Dec 2026)
- Launcher: round gold medallion (speech bubble with scales of justice), soft pulse ring (off for reduced-motion users), "AI" badge, pill-shaped "Ask MLA" label; phones show the medallion only, above the Call button.
- One-time teaser bubble after 6 s, once per browser session, AI mode only: "Have a legal question? Ask our AI assistant — in English or Urdu." / Urdu. Closes with ×, hides after 15 s.
- AI disclaimer at the top of every new chat (EN/UR): AI-generated from publicly available information, mainly this website; general and tentative; may be incomplete, out of date or inaccurate; not legal advice; no lawyer–client relationship; confirm at a consultation before acting; no CNIC/FIR/confidential details. Short permanent line under the input: "AI-generated · General information only · Not legal advice · Please verify at a consultation".
- Header shows "MLA AI Assistant" in AI mode. Guided mode (no CHAT_API) keeps the old look minus the AI badge/teaser.
- Checks: seo_check 0 issues; screenshots at 1280 and 390 px, English and Urdu.
- Urdu fix: phone numbers in the chat (Call button and numbers inside answers) are kept left-to-right, so 0333-3621111 no longer shows as 3621111-0333 in Urdu.
- AI switched ON: `CHAT_API = https://mla-chat.aqilnawaz.workers.dev`. Cloudflare Worker `mla-chat` (free Workers AI binding `AI`) is connected to this repository with Workers Builds: root `chat-worker`, `npx wrangler deploy`, branch main, preview builds off. Every merge to main redeploys the bot, so new guides reach it after `build_kb.py` refreshes `kb.json`. GitHub app "Cloudflare Workers and Pages" given access to this repo (owner approved, 2 Dec 2026).

## 2026-12-01 — Chat bot switched to FREE AI (owner: "always use free, else delete the bot option")
- `chat-worker/` now uses Cloudflare Workers AI on the Workers Free plan (10,000 Neurons/day free; free plan cannot be billed). Model `@cf/google/gemma-4-26b-a4b-it` (listed as still available on Workers Free, Cloudflare changelog 28 Jul 2026). Anthropic API removed: no key, no payment.
- When the daily free allowance is used up, the chat box shows "call or WhatsApp 0333-3621111"; buttons and booking keep working.
- `build_kb.py` also writes `chat-worker/dist/mla-chat-worker.js` (one file to paste into the Cloudflare dashboard). README rewritten for browser-only setup.
- PR #64 (chat box, guided mode) merged by owner instruction 1 Dec 2026.

## 2026-12-01 — Website assistant (chat box), owner chose by MCQ: AI bot, English + Urdu, leads to WhatsApp
- New `/mla-chat.js`, loaded (defer) on the 43 pages that load `/mla-track.js`. "Ask MLA" button bottom-left (above the Call button on phones/tablets, so no overlap); panel in the site's dark/gold colours; English/اردو switch (RTL, Nastaliq font loaded only when Urdu is chosen).
- Shows "general information only, not legal advice; don't type CNIC/FIR details" on every new chat. Menu: practice areas (nine, each linking to its page), office hours, location, online meeting, legal guides.
- "Book a consultation": name, phone, city, type of case, online-meeting tick → opens WhatsApp +92 333 362 1111 with the details typed in (counted by the existing GA4 WhatsApp click). Nothing is stored on the site.
- AI answers: `chat-worker/` (Cloudflare Worker, excluded from the site) answers only from the site's own pages (`kb.json`, built by `build_kb.py`) under the CLAUDE.md content rules. Key kept as a Cloudflare secret, never in the repo. Until the owner deploys it and fills `CHAT_API`, the box runs in guided mode (buttons only).
- Checks: seo_check 0 issues; tested at 390/768/1366 px on /, /ur/, a practice page, a guide and an Urdu page: no overlap with Call/WhatsApp buttons; AI replies rendered as plain text (HTML in replies is not executed). Pre-existing: homepage scrolls sideways at 768 px (967 px wide) with or without the chat box — not fixed here.
- **Awaiting authorization:** merge; Anthropic API key + spend limit (paid service); Cloudflare Worker deploy (see chat-worker/README.md).

## 2026-11-29 — Khula and FIA wording (Umer competitor report; owner approved by MCQ)
- Family page title: "Khula &amp; Family Lawyer in Bahawalpur | Divorce, Custody &amp; Maintenance" (title, og, twitter, WebPage name). H1 unchanged. Reason: Bing 29 Nov, "khula lawyer Bahawalpur" Umer #1, MLA #4.
- Cyber page title: "FIA &amp; Cyber Crime Lawyer Bahawalpur | PECA, NCCIA &amp; FIA Cases — MLA". Reason: Bing "FIA lawyer Bahawalpur" Umer #1, MLA #2.
- Cyber page: new paragraph on what stays with the FIA after the 2025 PECA change (immigration, human smuggling and trafficking, certain corruption and money-laundering cases). Sources checked: Dawn (NCCIA notified under PECA s.51; FIA ceased as designated agency); FIA Annual Administration Report 2025.
- Report: project doc claude/MLA-Competitor-Intelligence-Report-Umer-Malik-2026-11-29.md.

## 2026-11-29 — Fixes from ChatGPT audit #3 (owner approved by MCQ)
- Writ guide: 'divisions' -> districts assigned by LHC (incl. Bahawalpur, Bahawalnagar, Rahim Yar Khan), check current arrangement.
- Service Tribunal guide: PEEDA 2006 limits from official Punjab text (regulationswing.punjab.gov.pk): s.16(1) 30 days; s.19(1) 30 days; s.19(2) no decision in 60 days -> Tribunal within 90 days of filing.
- Property transfer guide: Fard/mutation via PLRA (online, Arazi Record Centre, Arazi Moawin), not Patwari; Fard is not proof of clean title.
- PECA guide: SMPRA and Social Media Protection Tribunal (Gazette 29 Jan 2025, link).
- NAB page: 'only' softened; s.5(o), Schedule, case-by-case.
- Homepage constitutional panel (07/09, hidden detail panel): same 'divisions' sentence fixed with the wording approved for the constitutional page on 28 Nov.
- Family page: Family Courts Act listed first as procedure; MFLO etc. as substantive law.
- Rejected (verified): NADRA typed-form/originals lines are from NADRA's own portal; homepage counters show real figures in HTML; 490+ cushion deliberate; sitemap has 43 URLs; 'best' sentences and testimonials kept by owner.
- Owner: 'Mian Ubaid Akhtar Advocate / Mian Law Associates' Maps listing is a separate lawyer; leave it.

## 2026-11-29 — Name variants (owner request: search my name, fill gaps)
- Google autocomplete turns 'mian aqil' into 'mian aqeel nawaz'; added Person alternateName [Mian Aqeel Nawaz, Aqil Nawaz, Aqeel Nawaz, میاں عاقل نواز] on all pages (hidden data only; owner kept visible name as 'Mian Aqil Nawaz').
- Name searches checked 29 Nov (signed-in browser): mlabwp.com.pk #1 with the Business Profile panel for Mian Aqil Nawaz, Mian Aqil Nawaz Advocate, Aqil/Aqeel Nawaz advocate Bahawalpur, Mian Aqeel Nawaz, contact number, Urdu name. Gaps: LinkedIn not in top 8; Lahore firm mianlawassociates.pk at #2 for bare 'Mian Law Associates'; wrong legal.com.pk listing at #6 for 'Mian Law Associates Bahawalpur'.

## 2026-11-29 — Search-demand content (owner approved topics by MCQ)
- Based on GSC queries (10–28 Nov: succession/NADRA 164 impr pos 10.4; khula 163 impr pos 15.8; NCCIA/cyber 31 impr pos 11.6; LHC case status 45 impr pos 8.9) and Google autocomplete.
- Succession guide: NADRA official fee (Rs 10,000 / 20,000; duplicate 5,000), NADRA's four conditions, official document list, decline certificate, Urdu summary box; new title/H1.
- Khula guide: Step 5 corrected (no 'dissolved from date of decree'), Step 6 Union Council, papers needed, iddat/remarriage caution; new title/H1.
- Cyber page + PECA guide: how to report to NCCIA (1799, complaint.nccia.gov.pk, office directory; Multan centre for South Punjab) and s.26A.
- New guide /legal-guides/lhc-case-status-bahawalpur/ (16-point template; sources: lhc.gov.pk case management, bahawalpur.dc.lhc.gov.pk). Sitemap 43 URLs; llms.txt; guides index card + ItemList.
- Guides index: Service Tribunal card moved from Family section to its own Service Matters section; stale 'guides being prepared' line removed.
- Sources checked live 29 Nov 2026: succession.nadra.gov.pk, nccia.gov.pk, lhc.gov.pk.

## 2026-11-28 — ChatGPT verification fixes (owner approved by MCQ)
- Urdu NAB FAQ: added National Accountability (Amendment) Act 2026 (inflation-indexed threshold, s.9(b) bail, s.32A FCC appeal) — had been missed when the English page was updated.
- English NAB page: s.32A appeal limited to a convicted person or PGA on the Chairman's direction.
- Writ guide: service matters routed to departmental remedy and Punjab Service Tribunal (Art. 212); writ only in limited cases.
- Property transfer guide: removed the disputed 'uniform 1%' stamp-duty claim (sources conflict on the urban rate); points to Article 23 and the current rate at registry.
- 7 Urdu pages: footer 'Criminal Law' link now goes to /criminal-lawyer-bahawalpur/.
- Cybercrime page title: 'Cyber Crime Lawyer Bahawalpur | PECA & NCCIA (ex-FIA) Cases — MLA'.
- Review count 480+ -> 490+ (Google 502 on 28 Nov; cushion because count fell 500->486 on 19-21 Nov). seo_check expects 490.
- Rejected ChatGPT claims (verified live): homepage counters already show real figures in HTML and to crawlers; canvas has no size attributes in HTML; GA loaded once; best-lawyer URL already redirects; GBP hours match.

## 2026-11-28 — Developer-spec fixes (owner approved by MCQ)
- Constitutional page: Bench jurisdiction line corrected (districts, not divisions; Article 198; removed 'all government actions').
- 15 legal guides: Article author and reviewedBy now #person (Mian Aqil Nawaz, Advocate High Court).
- Homepage: width/height added to 24 CSS-sized images (gallery strip left alone to avoid layout change).
- llms.txt: lawyer-near-me page added. CLAUDE.md: legal-text and quarterly law-change audit rule.
- Not applied: MLA-001 (locked paragraph, already accurate), MLA-008 (canvas is viewport-sized, claim false), hreflang on pages without Urdu counterparts.

## 2026-11-28 — NAB pages updated for National Accountability (Amendment) Act 2026
- Source: NA Bill text (na.gov.pk/uploads/documents/69a98cc76716e_914.pdf); reported gazetted 5 Mar 2026. s.5(o) Rs 500m indexed to PBS inflation from 1 Jul 2022; s.9(b) bail by Accountability Court and HC under CrPC 439/496/497/498; new s.32A second appeal to FCC within 30 days.
- NAB page body, key point and FAQ (visible + schema) updated; NAB/FIA arrest guide threshold and bail line updated; 'Expert' removed from guide descriptions. Owner approved 28 Nov 2026.

## 2026-11-28 — Family Courts Act fix and no-promise wording
- Homepage Family Courts card: MFLO 1961 replaced with West Pakistan Family Courts Act 1964, custody under Guardians and Wards Act 1890.
- Owner-approved rewording (no outcome promise, position kept): homepage bail line, About strategy line, Advocate page 'proven track record'. 'One of the established lawyers' left (locked paragraph).

## 2026-11-28 — Phone numbers in international format
- Owner request: show numbers with the country code for callers abroad. 61 visible numbers on 18 pages (mostly Urdu pages and meta descriptions) changed from 0333-3621111 / 0300-8681692 to +92 333 362 1111 (primary) / +92 300 868 1692 (secondary). tel: links and schema were already +92. No other change.

## 2026-11-28 — eLawyers.pk profile added to Person sameAs
- Owner request: link the eLawyers.pk profile across the ecosystem. Added https://elawyers.pk/lawyers/aqilnawaz to `sameAs` of the `#person` (Mian Aqil Nawaz) node in the JSON-LD of all 31 pages that define it. No visible change. Profile corrected the same day (name, photo, High Court Advocate, contact, cities, courts).
- seo_check 0 issues.

## 2026-11-28 — New guide: Service Tribunal appeal in Punjab (owner legal review: approved 28 Nov 2026)
- Service matters was the only practice area without a guide. New /legal-guides/service-tribunal-appeal-punjab/ with all 16 template headings: Art. 212; Punjab Civil Servants Act 1974; Punjab Service Tribunals Act 1974 s.4; PEEDA 2006 ss.16–17 (departmental appeal/review, revision); 7-day show-cause reply; non-civil-servants → writ where rules non-statutory; further appeal "to the apex court with leave — take current advice" (27th Amendment).
- No fixed limitation days stated except the PEEDA 7-day reply; all other periods described as short, take advice.
- Registered in sitemap.xml, llms.txt, /legal-guides/ (card + ItemList); linked from the service matters page. Byline "Last legal review: November 2026 by Mian Aqil Nawaz, Advocate High Court" (owner approved 28 Nov 2026).
- seo_check 0 issues; mobile 390 px checked.

## 2026-11-28 — Guide accuracy fixes (owner legal review: approved 28 Nov 2026)
- PECA guide: section numbers corrected against the official PECA index (Sindh Judicial Academy, updated 2025): s.9 glorification, s.10 cyber terrorism, s.20 offences against dignity, s.24 cyber stalking (previously listed as 15, 17, "online harassment", 10).
- Khula guide: forum corrected. Was "husband's last known place of residence"; now rule 6 West Pakistan Family Courts Rules 1965, including the proviso letting the wife file where she ordinarily resides.
- Khula, divorce and writ guides: "Timeline" sections promising 3–6 months / 1–2 years / 6 months–2 years replaced with no-promise wording (CLAUDE.md: no timing promises). Divorce keeps the MFLO s.7 90-day rule.
- Property transfer guide: "stamp duty currently 2%" replaced; Punjab ordinance of April 2026 fixed a uniform 1% (Dawn, Business Recorder), with advice to confirm the rate at registry.
- Kept by owner decision (28 Nov 2026): civil guide's "over 25 years" line. Court-fee cap Rs 15,000 checked and left unchanged.

## 2026-11-28 — All eight other practice pages: case stages, documents checklist, author note (owner legal review: approved 28 Nov 2026)
- Owner instruction 28 Nov 2026: "do all areas if required". Audit: none of civil, family, property, inheritance, service, constitutional, cyber-crime, NAB had a step-by-step section, a documents list or an author note; constitutional and cyber-crime did not link their own guides (writ petition, PECA); service matters has no guide.
- Each page gains "How a … Moves" (6–7 stages drawn from its reviewed guide or settled statute), "What to Bring to Chamber No. 39", a "do not" line, and an "About this page" note linking to /about/ with "Last legal review: November 2026 by Mian Aqil Nawaz, Advocate High Court" (owner approved 28 Nov 2026). Constitutional and cyber-crime now link their guides; service matters links the constitutional page for writ cases.
- Service, constitutional and cyber-crime pages lacked the shared `.page-main h2` / `.legal-note` CSS line used on the other practice pages; the identical line was added so the new sections render the same. No other design change.
- No timelines, limitation periods, fee figures, outcome promises, superlatives, experience years or case law. FAQs unchanged. dateModified 2026-11-28. seo_check 0 issues; desktop 1200 px and mobile 390 px checked, no sideways scroll.

## 2026-11-28 — Criminal page: case stages, documents checklist, author note, 2 FAQs (owner legal review: approved 28 Nov 2026)
- Ranking plan step 2 (owner approved building it as a PR, 28 Nov 2026). Criminal page gains a "How a Criminal Case Moves in Bahawalpur" section (FIR → pre-arrest bail → arrest/remand → post-arrest bail → challan → trial → appeal), consistent with the reviewed After-FIR guide and linking to it; "What to Do First" expanded into a documents checklist; an "About this page" author note linking to /about/.
- Two FAQs added (now 9 of max 10): police remand under s.167 CrPC (15-day total limit, as in the reviewed guide) and bail after Sessions refusal (fresh application to LHC Bahawalpur Bench). FAQPage JSON-LD updated to match; dateModified 2026-11-28.
- No limitation periods, outcome promises, timelines, superlatives or case law. No personal experience years (locked content untouched). Owner reviewed and approved the legal text on 28 Nov 2026; author note reads "Last legal review: November 2026 by Mian Aqil Nawaz, Advocate High Court".
- seo_check.py: 0 issues. Desktop render checked.

## 2026-11-28 — Homepage stops competing with practice pages; clearer search snippets
- Search check (28 Nov 2026, Bahawalpur): the HOMEPAGE, not the practice page, ranked for "criminal lawyer bahawalpur", "family lawyer bahawalpur" and "cyber crime lawyer bahawalpur". Cause: four homepage link cards were H2 headings using the practice pages' exact H1 phrases ("Criminal Lawyer in Bahawalpur", "Family Lawyer in Bahawalpur", ...). Changed those four H2 to styled link titles (`p.seo-card-t`, same font/size/colour/weight). Links and anchor text unchanged; desktop 1366 px and mobile 390 px look the same; no sideways scroll. Owner approved (audit improvement 1).
- Meta / OG / Twitter descriptions rewritten for criminal, family, cyber-crime, lawyer and advocate pages to add the principal's name and phone (Search Console: "best lawyer in bahawalpur" 45 impressions, 0 clicks; "advocate bahawalpur" 37, 0). Neutral wording, no superlatives, 142–150 characters.
- Not changed: titles, H1s, page text, locked content, design, review count.

## 2026-11-28 — Audit fixes: review wording, /data/ off the site
- Homepage "why choose us" badge said "480+ Verified Google Reviews". Google does not verify reviewers and CLAUDE.md allows only "480+ Google Reviews", so "Verified" removed (owner approved, 28 Nov 2026 digital ecosystem audit, Fix 7).
- `data/reviews.json` (old list of 6 reviewer names, "totalCount 6", contradicting 480+) was publicly served at /data/reviews.json although no page loads it. Added `data/` to `_config.yml` `exclude:`. File stays in the repo.
- Not changed: review count, rating, locked content, design.

## 2026-11-21 — Review count corrected to 480+
- Google Maps (embedded map data, 21 Nov 2026) shows 4.9 from **486** reviews, down from 500 on 19 Nov. The site said "500+", which overstated. Set every `.mla-review-count` (9) and the homepage `data-count` to 480+ / 480; `seo_check.py` expects 480; identity doc updated. Rating 4.9 unchanged.

## 2026-11-19 — Sitemap lastmod refreshed
- 12 sitemap entries (home, /ur/, about, contact, 8 legal guides) still showed 11 or 16 Nov although each page was changed on 19 Nov (git log). Set to 2026-11-19 so Google and Bing recrawl them.

## 2026-11-19 — After-hours urgent call line
- Owner confirmed (19 Nov 2026) the main number is answered after office hours for urgent matters.
- Added "Urgent matters after office hours (for example, an arrest): call +92 333 362 1111" to the contact page Office Hours box, and the Urdu equivalent to the sidebar of 11 Urdu pages.
- Deliberately NOT "24 hours"/"24/7": schema openingHours and GBP hours unchanged (Mon–Sat 07:30–23:30, Sun 11:30–23:30) to keep hours consistent; no timing promise.

## 2026-11-19 — Faster mobile portrait
Owner approved in chat. The phone-only hero portrait now loads 240/360px square crops (same photo) instead of the full-size image, and the desktop side photo (hidden on phones but still downloaded) now serves the same 240px file on screens ≤960px via <picture>. Fixes PageSpeed "improve image delivery" (mobile LCP 4.8 s).

## 2026-11-19 — Sharper header logo on phones (same old design)
Owner approved in chat. Added 256px and 384px versions of the old logo (from images/mian-law-associates-logo.webp) and a srcset on every header logo, so high-density phone screens get a sharp image. Design unchanged.

## 2026-11-19 — Homepage mobile header buttons (branch `claude/home-mobile-header-ctas`)
Owner approved in chat. Phones only (≤640px): a Call Now + WhatsApp row under the homepage header, styled like the inner pages' header buttons. Desktop unchanged; menu button unchanged.

## 2026-11-19 — Old logo restored + smaller mobile headline (branch `claude/headline-and-old-logo`)
Owner request in chat: restore the logo used before today (header `mian-law-associates-logo-128.webp` from before 202ed82; schema `logo` back to `mian-law-associates-logo.webp`). The plain logo files stay in /images for directory listings. Homepage H1 on phones (≤640px): 11vw → 8vw (text unchanged).

## 2026-11-19 — Mobile hero portrait (branch `claude/mobile-hero-portrait`)
Owner approved in chat. Homepage only, screens up to 960px: the existing portrait (mian-aqil-nawaz-advocate-high-court-portrait.webp) shows in a 120px round gold-bordered frame above the H1, where the desktop side photo is hidden. Desktop unchanged; no new image.

## 2026-11-19 — Readability: muted text colour (branch `claude/mobile-footer-space`)
Owner approved in chat. `--muted` lightened for contrast on the dark background: homepage #8a7258 → #a08a6e, inner pages #8a8070 → #a39a8a (same hue). Gold, fonts, layout unchanged.

## 2026-11-19 — Mobile footer space (branch `claude/mobile-footer-space`)
Owner approved in chat. On screens up to 640px, footer gets 80px bottom padding so its last lines are not hidden behind the floating Call/WhatsApp buttons. Buttons, colours and desktop layout unchanged.

## 2026-11-19 — Search-term variants (re-done from PR #27, branch `claude/search-variants-v2`)
Owner approved in chat. Near-me page adds "advocate near me"; choosing-a-lawyer guide adds best advocate, top 10 lawyers, vakeel/vakil and case-specific searches; Urdu achha-wakeel page adds ٹاپ وکیل and case types. No self-claims; "no list can tell you" line kept.

## 2026-11-19 — WhatsApp availability wording (branch `claude/whatsapp-office-hours`)
Owner instruction: WhatsApp is answered in office hours; after hours clients leave a message. Replaced "WhatsApp 24 hours" on /contact/ (3 places) /about/ (1) and the 11 Urdu pages (sidebar "واٹس ایپ (24 گھنٹے)" → office hours / leave a message). Reason: Google AI Overview was describing the firm as "online services open 24 hours".

## 2026-11-19 — Audit fixes (branch `claude/audit-fixes-2026-11-19`)
Owner instruction in chat: fix what the 19 Nov audit found, but leave the search-term paragraphs and anything about Bar Council wording untouched. Design unchanged.
- Schema (30 pages): LegalService `alternateName` is now ["Mian Law Associates Bahawalpur", "MLA Bahawalpur"] to separate the firm from same-name firms in Lahore/Peshawar; LinkedIn added to the organisation `sameAs`.
- Footer (40 pages): YouTube and TikTok links added next to LinkedIn, same style, where missing.
- WhatsApp (280 links): pre-filled first message (English pages: "Assalam o Alaikum, I would like legal advice about: "; Urdu pages: Urdu equivalent). Tracking regex still matches.
- PECA guide and guides hub: description "FIA process" → "the NCCIA inquiry".
- Homepage reviews heading: "Real Reviews from Google" → "Selected Reviews from Google" (the widget shows a hand-picked set).
- Not changed (owner decision or standing rule): search-term paragraphs; homepage practice panels (required by CLAUDE.md); locked history text; CSS consolidation (deferred: design-freeze risk).
seo_check: 0 issues.

## 2026-11-19 — Case-search coverage (branch `claude/case-search-coverage`)
Owner request: be found for lawyer/advocate/wakeel + case type (khula, bail, etc.). Each of the 9 practice pages gets one natural paragraph naming its case types with lawyer/advocate/wakeel wording, a link to the choosing-a-lawyer guide, and an Urdu line linking its Urdu page. Six new Urdu pages (civil, inheritance, service matters, constitutional, cyber crime, NAB) reuse only verified statements already on the English pages; all nine areas now have Urdu pages with hreflang pairs. No "best/top" self-claims.

## 2026-11-19 — "Choosing a good lawyer" guide, EN + UR (branch `claude/choose-lawyer-guide`)
Owner request (covers good lawyer / achha wakeel / best lawyer searches without self-praise). New: /legal-guides/choosing-a-lawyer-bahawalpur/ and /ur/achha-wakeel-bahawalpur/ (hreflang pair). Linked from the guides hub, /lawyer-bahawalpur/ and /ur/. Sitemap and llms.txt updated.

## 2026-11-19 — GA4 tracking switched on (branch `claude/ga4-activate`)
Owner request in chat. GA4 property "mian law associates" (Pakistan time); web stream mlabwp.com.pk created 19 Nov 2026; Measurement ID G-8V11PZG188 set in `/mla-track.js`. Events: click_call, click_whatsapp, click_directions, click_email, click_review. In GA4, mark click_call and click_whatsapp as key events (conversions).

## 2026-11-19 — Content & structure batch 1 (branch `claude/content-structure-batch1`, awaiting owner merge; includes PR #20)
Owner approved in chat on 19 Nov 2026 (MCQ answers). Design and theme unchanged.
- Homepage: the nine practice panels keep their titles, intros, service titles and links; the 70 duplicated legal descriptions and 9 keyword lines were removed (panel text 2,655 → 1,265 words) so each practice page can rank for its own topic.
- `/lawyer-near-me-bahawalpur/` kept at the owner's request and rewritten as a directions/visit page (how to reach the chambers, hours, courts nearby, what to bring, all nine areas, Urdu paragraph). Removed "WhatsApp 24 hours", "same-day consultation" and "experienced, and trusted". Locked 1997/reviews line unchanged. Footer link now points to Inheritance; the lawyer page links to it.
- `/lawyer-bahawalpur/` (334 → 713 words) and `/advocate-bahawalpur/` now link all nine practice areas and describe courts, location, hours and Urdu option. Locked first paragraphs unchanged.
- Practice pages: two new verified FAQs each (4 → 6), visible text and FAQPage schema identical.
- New guides (16-point template): after-fir-registered-pakistan, maintenance-suit-pakistan, succession-certificate-pakistan. Rebuilt: fir-cancellation, property-dispute.
- Urdu pages: /ur/criminal-lawyer-bahawalpur/, /ur/family-lawyer-bahawalpur/, /ur/property-lawyer-bahawalpur/ with hreflang pairs to the English pages.
- Sitemap, llms.txt and keyword map updated. `scripts/seo_check.py`: 0 issues. Desktop 1366 px and mobile 390 px rendered; no sideways scroll.
- Sources checked 19 Nov 2026 for new legal statements: Limitation Act Arts 91, 120, 164; CrPC ss.154, 167, 173, 496–498; Family Courts Act 1964 ss.13(3), 14(3), 17-A; Punjab Land Revenue Act 1967 s.172; PECA s.16; NAB Rs 500m (SC, Sept 2024); NADRA SFUs nationwide (Aug 2025).
- Review pass (19 Nov 2026): corrected the service-matters writ FAQ (writ generally needs statutory service rules; non-statutory = master and servant), removed duplicated NADRA wording from the inheritance FAQ, added the section 14 appeal exception to the maintenance guide, clarified the federal 2020 / Punjab 2021 Acts in the succession guide, fixed two Urdu statute names, and changed /contact/ "six days a week" to "seven days a week" (Sunday hours exist).
- Flag for owner: /advocate-bahawalpur/ previously said "WhatsApp 24 hours" (removed in the rewrite of that line); confirm if it should return.

## 2026-11-19 — Enquiry tracking, FAQ schema, claims clean-up (branch `claude/tracking-faq-schema-claims`, awaiting owner merge)
Owner request in chat on 19 Nov 2026 (audit items 1 and 2). No GBP or social changes.
- Added `/mla-track.js` to all 27 content pages (not redirect stubs, 404 or promo-video). Counts Call, WhatsApp, Directions, Email and Write-a-review clicks as GA4 events (`click_call`, `click_whatsapp`, `click_directions`, `click_email`, `click_review`). **Inactive until the owner's GA4 Measurement ID is entered in the file.**
- Homepage FAQPage schema rebuilt from the 12 visible FAQ answers (the old 8 schema questions were not on the page, a structured-data guideline breach). WebPage dateModified → 2026-11-19.
- Homepage HTML fix: the FAQ section sat after `</body>`; `</body>` moved to just before `</html>`.
- Claims removed (PBC Rule 135 / house rules): "widely recognised as a reliable, result-driven law firm", "Expert criminal defence", "Specialist defence", "specialist intervention … expert defence"; "expert" removed from six legal-guide CTAs.
- About page: three unverified testimonial cards (Muhammad Asif, Tariq Mehmood, Sana Bibi; two stated outcomes/timing such as "bail granted the same day") replaced by three reviews from `data/reviews.json`. Blockquote "TOP-NOTCH … fight hard to get the best results" replaced. Generic "Experience, Expertise, Authoritativeness, and Trustworthiness" sentence replaced with a plain lead-in.
- Homepage carousel and `data/reviews.json`: removed Hammad Ali ("achieving the best outcomes") and Taiba Batool ("TOP-NOTCH … best results"); they stay on Google.
- NOT changed (locked content, owner decision needed): homepage "a proven legal track record" (Established Since 1997 item); /advocate-bahawalpur/ "a proven track record matter above all"; /about/ "outcome-focused … decisive and legally sustainable results".
- Review count 490+ → **500+** everywhere (Google Maps: 4.9 from 500 reviews, checked 19 Nov 2026; owner request). `seo_check.py` now expects 500.
- `scripts/seo_check.py`: 0 issues.

## 2026-11-16 — Sunday hours added where missing (branch `claude/sunday-hours-2026-11-16`, awaiting owner merge)
Owner request in chat on 16 Nov 2026.
- /contact/: meta, OG and Twitter descriptions (and the matching schema text) now read "Mon–Sat 7:30 AM–11:30 PM, Sun 11:30 AM–11:30 PM" (they gave Mon–Sat only).
- /advocate-bahawalpur/: closing line now includes "Sun 11:30 AM – 11:30 PM", matching its sidebar and the rest of the site.
- Checked, no change needed: every other page, every openingHoursSpecification schema block and the homepage already show Sunday 11:30 AM – 11:30 PM. /ur/ shows no hours. Redirect stubs carry no hours.
- `scripts/seo_check.py`: 0 issues.

## 2026-11-16 — Audit fixes (branch `claude/audit-fixes-2026-11-16`, awaiting owner merge)
Owner-approved in chat on 16 Nov 2026.
- Completed: removed three teaching reviews (Mahar Shakeel, Talha Memon, Usman Saeed) from the homepage review carousel and `data/reviews.json`; they stay on Google.
- Completed: homepage counters keep their real figures for crawlers, AI tools and reduced-motion users (a JS-rendering crawl had captured "0").
- Completed, **legal review needed**: rewrote three homepage FAQ answers: possession suit (SRA 1877 ss.8–9, Limitation Act, Illegal Dispossession Act 2005), property transfer (TPA s.54, Registration Act ss.17, 23, mutation), electronic evidence (ETO 2002, QSO Art.164).
- Completed: width/height on the logo, QR and four review images (CLS). Other images left alone: their CSS has no height, so attributes would distort them.
- Decision: homepage keeps nine cards and nine panels (standing owner rule). Font trimming skipped: browsers only download faces in use, so no real gain.
- Checked, no change needed: hours already Sun 11:30 on every page in `main` (the audit used a stale snippet).

## 2026-11-16 — Review count 475+ → 490+ (Google shows 493, 4.9). All `mla-review-count` spans and the homepage stat updated.

## 2026-11-16 — Urdu page, secondary phone, spam-signal clean-up (branch `claude/urdu-page-nap-fixes`, awaiting owner merge)
Owner-approved in chat on 16 Nov 2026.
- New `/ur/` Urdu overview page (RTL, Noto Nastaliq Urdu), hreflang pair with `/` (ur, en, x-default); linked from the homepage footer; added to sitemap.xml, llms.txt and the keyword map. Name spelling per owner: میاں عاقل نواز. **New legal text: owner review required before merge.**
- Secondary phone +92 300 868 1692 added as "alternate": homepage contact card, footer Contact list (26 pages), /contact/ card, and a second `ContactPoint` in the LegalService schema (26 pages). Primary number unchanged everywhere else.
- Removed the meta keywords tag from the homepage (Google ignores it).
- Footer "Also Serving South Punjab" block (26 pages): the "Lawyer in [city]" list became one plain sentence naming the approved service area (Google spam policy lists city blocks as keyword stuffing).
- Link text "Best Lawyer (in) Bahawalpur" → "Lawyer in Bahawalpur" (13 links; same target). /best-lawyer-bahawalpur/ and /best-advocate-bahawalpur/ redirects untouched.
- 9 homepage "← All Practice Areas" links: `href="#"` → `href="/#practice"` (the click behaviour is unchanged).
- Not changed: titles, H1s, URLs, canonicals, the review count, locked history text, layout.

## 2026-11-11 — Homepage "Legal Blog" section: cards link to all 10 guides (LIVE)
Committed directly to `main` as `de31e70` from the GitHub web editor (no pull request). Owner request: "Full redesign of section"; owner decision after it went live: "Keep it live".
- `#blogs` now shows 10 cards, one per existing guide, each linking to its guide page, plus two tiles: "Browse all legal guides" (`/legal-guides/`) and "Discuss your case" (phone). Before: 6 unlinked mini-articles dated Nov 2024–Apr 2025, whose only buttons were phone links.
- Card dates now come from each guide's own `dateModified` ("Updated Jul 2026" / "Updated Nov 2026"). The descriptions say what each guide covers, with no new legal statements.
- Same palette, fonts, grid, `blog-card`/`reveal` classes and responsive rules. 5 CSS lines added (stretched card link, focus outline). In-section contrast raised: date, label and body text.
- Unchanged: heading, subtitle, disclaimer, "Get Legal Consultation" button, JSON-LD, title/meta, review count, `#guides` section.
- Design-freeze exception (SEO Master Protocol §2) for this one section: accepted by the owner when keeping it live.
- Removed with the old cards: the owner-corrected mutation (L2/L6) and injunction (L12, Order XXXIX) card text. Those topics have no guide page yet.
- **Still pending:** Mian Aqil Nawaz's review of the 10 card descriptions.
- Tested before commit: `scripts/seo_check.py` 0 issues; local preview at 1366 px (3 columns) and 390 px (1 column, no horizontal scroll); no console errors. Live check: 15 `/legal-guides/` links on the homepage (4 footer + 11 new).

## 2026-11-11 — Technical SEO audit: approved fixes only
- Homepage FAQ (legal accuracy, owner approved): rewrote "How is FIR quashing possible?" (s.561-A CrPC / Art. 199, exceptional cases; s.249-A/265-K after challan), "How is property divided in divorce?" (no general division; dower, dowry articles, maintenance; FCA 1964) and removed "Legal representation ensures fair outcome" from the custody answer (now cites the Guardians and Wards Act 1890 and visitation).
- Homepage: invalid nested address link in the "Chamber No. 39" credential replaced with equivalent valid markup (pixel-identical; removes an empty link).
- Homepage: hero particle animation now runs only while the hero is on screen and the tab is visible; respects reduced-motion.
- Homepage + About: the video poster loads only when the video section nears the screen.
- Measured (Lighthouse mobile, local, 2 runs): performance 73–76 → 79–81, TBT 280–350 → 150–220 ms, weight 641 → 577 KiB, accessibility 93 → 97. Lab LCP 4.8 → 4.6 s.

## 2026-11-11 — Chamber interior photo
- Added owner's real photo of Chamber No. 39 (`images/gallery/mian-law-associates-chamber-39-interior-bahawalpur.webp`, 1200×900) as the 2nd, double-width tile in the homepage and About gallery (grid now 4 columns on desktop so rows stay full).

## 2026-11-11 — Introduction video, photo gallery, firm "28+ years"
- New 35-second introduction video `/media/mian-law-associates-introduction.mp4` (720p, 3.9 MB, silent, click-to-play, `preload="none"`) with poster image. Firm-attributed "28+ years since 1997"; all nine practice areas; Mian Aumer Nawaz as Founder Member.
- New tabbed "Video | Photo Gallery" section on the homepage (`#media`, between Courts and Why Choose) and the About page (before Client Reviews). VideoObject JSON-LD added on both.
- 10 owner-supplied photos added in `images/gallery/` (WebP, alt text, captions).
- NOT published (owner was told why): Supreme Court photo (would imply Supreme Court practice), courtroom interior photo, family-with-children photo and LHC Bahawalpur Bench photo (both carry Google's "AI-generated content" label), business card, round logo and poster with "27+ years"/"Results that matter" (only the Mailsi notification document was cropped and used).
- Footer label on all 26 pages: "Established 1997 · 28+ Years · Bahawalpur, Punjab" (firm wording, owner request).
- `_config.yml`: whole `promo-video/` folder excluded from the site (old promo said "28+ years" as a personal claim).

## 2026-11-11 — Internal files physically excluded from the website
- Removed `.nojekyll`; added `_config.yml` with `exclude:` (docs/, scripts/, CLAUDE.md, README.md, promo-video notes/config).
- Tested with the github-pages gem (Jekyll 3.10.0): 117 website files published byte-identical, 24 internal files not published, nothing generated.
- The files remain in the public GitHub repository (and history); a private repository would be needed to hide them there.

## 2026-11-11 — Targeted legal correction pass (owner-authorised items 1–8)
Text-only edits (HTML tags byte-identical; no layout, H1, colour, font, logo, contact or review changes; locked history untouched).
- Homepage criminal panel: s.22-A no longer says "Sessions Judge as Judicial Magistrate" → Ex-officio Justice of Peace (Sessions Judge or nominated ASJ, s.25 CrPC), s.22-A(6).
- Homepage s.491: High Court powers + s.491(1A) conferral on Sessions/Additional Sessions Judges; forum depends on facts.
- Homepage FAQ pre-arrest bail: s.498, non-bailable offences, mala fide test; bailable = right under s.496; no general pre-FIR protection.
- Cyber: "Pakistan Electronic Crimes Act" → Prevention of…; complaint to NCCIA (homepage panel, cyber page, PECA guide heading/step 2, guide card title);
  Personal Data Protection Bill stated as proposed, not enacted.
- Homepage FAQ PECA offences (ss.3–5, 13–14, 20–21, 24, 26A) and online-harassment procedure (NCCIA inquiry, PPC matters to police).
- Homepage FAQ + guide card mutation: forum/remedy/limitation depend on the order and statute (PLRA 1967); civil declaration where title is disputed.
- Homepage FAQ khula vs dissolution under DMMA 1939 s.2. Homepage injunction guide: Order XXXIX rr.1–3 CPC, ss.54–56 SRA 1877.

## 2026-11-11 — SEO / performance execution — PR #10 (AWAITING PRODUCTION APPROVAL)
- Lighthouse (local, Google's mobile/desktop throttling; the PageSpeed API quota is 0 for unauthenticated use):
  Home mobile perf 73 → 83, LCP 6.5 s → 4.3 s, SEO 92 → 100, a11y 89 → 91, weight 1,064 → 562 KB; practice/guide pages 98–99 → 100, 632 → 131 KB.
- 128 px logo (5 KB) for all small logo displays (the original 520 KB file is kept for schema/social); non-blocking Google Fonts on 27 pages
  (preload + onload, noscript fallback, gstatic preconnect); footer h5 → h3.fh (identical look) to fix heading order; underline body-text links.
- Homepage: 19 javascript:void(0) links → crawlable (photo lightbox keeps working via return false; panel back buttons use '#').
- Legal precision: 22-A(6) / Ex-officio Justice of Peace = Sessions Judge or nominated Additional Sessions Judge (s.25); s.491 forum includes LHC.
- robots.txt: /docs/, /scripts/, CLAUDE.md, README.md excluded from crawling (not a security control); removed data/raw review copy paste.txt;
  FAQ draft marked as an unpublished draft; tracking parameters removed from Instagram/YouTube links; sitemap lastmod 2026-11-11.
- LOCKED CONTENT untouched (verified by diff). A nested-link defect inside the locked "Chamber No. 39 — Est. 1997" box was left as is because of the lock.

## 2026-11-11 — Independent live audit corrections — PR #9 (AWAITING PRODUCTION APPROVAL)
- B1 removed the Supreme Court implication (the owner's exact replacement sentence).
- B2 added detailed panels 08 Inheritance and 09 Service Matters (existing design), renumbered all to /09, added a "Full Practice Page →" link to each panel,
  made cards 08/09 open their panels, and fixed the 7 panel titles that closed with </h1>.
- B3 removed bail timing claims ("within hours", "1–3 days"); same-day filing/preparation reworded so the court controls the outcome and timing.
- B4 removed "most powerful remedy" (homepage + writ guide); now neutral Article 199 wording.
- B5 NCCIA/FIA sync (cyber page meta/schema, homepage white-collar panel).
- B6 pre-arrest bail FAQ: mainly relevant to non-bailable offences; s.496 right in bailable offences.
- B9 firm-only history: personal "since 1997 / 28+ years" claims replaced (Home, About, Advocate, Lawyer, Lawyer-near-me, 2 guides).
  Also removed "top result for lawyer near me", "most accessible and trusted", "results speak for themselves".
- Kept by owner decision: About-page client testimonial.

## 2026-11-11 — Homepage H1 / title (owner's exact wording) — PR #8, AWAITING PRODUCTION APPROVAL
- Decision log: the owner set the exact homepage wording:
  - H1 "Mian Aqil Nawaz — Advocate High Court & Lawyer in Bahawalpur"
  - supporting line listing the nine areas
  - location line "Advocate High Court | Chamber No. 39, District Courts, Bahawalpur."
  - title "Mian Aqil Nawaz Advocate High Court | Mian Law Associates Bahawalpur" (also og/twitter/schema)
- Search-equity note: the new title no longer begins with "Lawyer & Advocate in Bahawalpur". Monitor "lawyer Bahawalpur" impressions in Search Console for 4 weeks after go-live.
- Note on process: PR #7 was deployed on the owner's "Do urself" before the owner's later instruction to review first. From now on, production merges only after an explicit final approval.

## 2026-11-11 — Fresh live audit corrections — PR #7
- Verified live: 400+/424+/7-areas/duplicate heading were already fixed. The owner's audit had read a cached or indexed copy.
- Fixed (legal accuracy): homepage pre-arrest bail card (s.498 CrPC, apprehended arrest, mala fide; Sessions Court first);
  homepage mutation card (no unqualified "30 days"); khula guide dower return (Punjab 2015 amendment, checked case by case);
  NAB guide bail (2022–23 amendments restored Sept 2024; Rs 500m threshold).
- Homepage H1 shortened to "Mian Aqil Nawaz – Advocate High Court, Lawyer in Bahawalpur" (title tag unchanged).

## 2026-11-10 — Cloudflare HTTPS settings applied by the owner
- Owner turned on Cloudflare "Always Use HTTPS" and "Automatic HTTPS Rewrites", and set Minimum TLS to 1.2. Encryption mode left on Automatic (Full).
- Tested: http://mlabwp.com.pk/robots.txt (no script) now ends at https:// (server-side redirect); TLS 1.1 handshake refused, TLS 1.2 accepted.
- Pending: fresh SSL Labs grade (expected A); HSTS to be considered about a week later.
- The Cloudflare account is the owner's own (aqilnawaz@gmail.com). Before the fix, about 368 of 1,144 requests a day arrived over plain HTTP.

## 2026-11-10 — Browser-security fix + approved Phase One items — PR #5
- Root cause of the iPhone ⚠ triangle: http://mlabwp.com.pk is served over plain HTTP (status 200, no redirect) because Cloudflare
  "Always Use HTTPS" is off. Certificates are valid (Cloudflare/Let's Encrypt, apex + *.mlabwp.com.pk, to Jan 2027), there is no mixed content,
  and DNS (apex and www) points to Cloudflare. Owner is applying the Cloudflare setting with Claude's steps.
- Safety net (owner-approved): a one-line script in every page's <head> switches http:// to https:// for mlabwp.com.pk and www only.
- Removed the hidden homepage "Additional Practice Areas" block (display:none, but indexed; listed "Corporate & Commercial Law").
- New /legal-guides/ hub (CollectionPage + ItemList); guide breadcrumbs and site "Blog" links now point to it; sitemap 26 URLs; llms.txt updated.
- FAQPage data added for the visible FAQs on Service Matters, Constitutional and FIA & Cybercrime.
- Drafted docs/MLA-FAQ-DRAFT-BATCH-1.md (Criminal, Family, Inheritance) for owner legal review — not published.
- Owner decisions: keep identity wording (Aumer = Founder Member/pioneer; Aqil = Owner & Principal); do not edit the "Mian Allah Nawaz" entry or link it.

## 2026-11-10 — Supreme Digital Authority mandate: Phase One (audit only)
- No website or account changes. Added `docs/MLA-FAQ-AND-PROCEDURE-PROTOCOL.md` (permanent protocol) and `docs/MLA-PHASE1-AUDIT-2026-11-10.md`.
- Awaiting owner discussion and approval of the individual recommendations.

## 2026-11-10 — Second live audit (owner order) — PR #4
- Data: homepage "7 Practice Areas" → 9; "7-Domain Expertise" → "Nine Practice Areas" (all nine listed); homepage practice grid now shows all 9 cards
  (added Inheritance, Service Matters) linking to each URL; fixed "Property Advocate & Lawyer in Bahawalpur in Bahawalpur" and "Lawyeryer"; removed duplicate footer link.
- Credibility: removed "winning arguments", "it is winning", "one of the most reviewed", "hundreds of criminal matters", "countless high-profile",
  "distinguished / commanding / renowned", "a leading", "most experienced and trusted", "regularly order reinstatement with back pay".
- Legal (owner approval required before merge): PECA investigations now by NCCIA (2025 amendment) instead of FIA Cybercrime Wing (13 places);
  PECA punishment corrected (up to 14 years, s.10; s.26A up to 3 years/Rs 2m) instead of "up to 7 years"; NAB Rs 500 million threshold, amendments
  restored by the Supreme Court in Sept 2024; Service Tribunal limit "generally 30 days" instead of "90 days"; talaq notice "as soon as may be" (s.7 MFLO)
  instead of "within 90 days"; khula attributed to the Family Courts Act 1964 (Punjab) instead of DMMA 1939; maintenance statutes corrected;
  custody statement made welfare-based; "not legal advice" notice added to Service Matters, Constitutional and Cybercrime pages.
- The +923000000000 number does not appear anywhere in the repository or live HTML (it was only in the homepage schema before PR #1).

## 2026-11-10 — Live verification after PR #3
- Deployed: PR #3 merged (main = e82c354), Pages run #45 succeeded; live at 18:30:36 GMT.
- Tested live (desktop 1366 px and iPhone 13): 475+ shown 6 times on the homepage and 2 on About; rating 4.9 shown 3 times; no stale counts
  anywhere in the visible text; no horizontal scroll. Screenshots taken from the production URL.
- Found: plain http://mlabwp.com.pk/ is NOT redirected to https (served over HTTP with status 200). The site is behind Cloudflare, so the fix is
  Cloudflare → SSL/TLS → Edge Certificates → "Always Use HTTPS" = On (owner action). www → apex https works.

## 2026-11-10 — Review-count correction (owner report)
- The owner reported old counts on the live homepage. Verified: three were missed in the first pass (search looked only for the phrase
  "400+ Google Reviews"): "Over 400 five-star client reviews", the "400+ GOOGLE REVIEWS" header counter, and the "400+" stats bar.
- Fixed all three with `.mla-review-count` (8 instances now: 6 on the homepage, 2 on About). `seo_check.py` now flags ANY visible
  "<number> … reviews" that is not 475.
- Owner decision: Sunday hours 11:30 AM–11:30 PM everywhere (was 11:00 AM on most pages and in the schema); WhatsApp 24 hours confirmed.
- Owner decision: the Google rating is 4.9. Changed the homepage 5.0 figures (3) to 4.9 via `.mla-rating`; About already said 4.9.
- Note: the site is served through Cloudflare (cache max-age 600 s). Browsers may show the old copy for up to 10 minutes after a deploy.

## 2026-11-10 — Production deployment
- Deployed: PR #1 merged to `main` (merge commit a67572d) with the owner's approval; GitHub Pages run #43 succeeded.
- Tested live: 25 sitemap pages return 200 with valid JSON-LD and one H1; 10 legacy URLs redirect; 13 images load; /diary/ returns 404;
  robots.txt, sitemap.xml, llms.txt and the IndexNow key file are live; 475+ review text and Founder Member text are live.
- Completed: IndexNow submission accepted (HTTP 202).
- Fix found by the live crawl: 24 pages had relative canonical URLs (the build script's link rewrite ran after the canonicals were written).
  Made them absolute and added an "absolute canonical" test to `scripts/seo_check.py`. Awaiting authorization: PR #2.
- Environment: created the personal cloud environment "businesswebsite" (allows api.indexnow.org and mlabwp.com.pk) for live checks.

## 2026-11-10 — Digital Authority mandate
- Completed and tested: review count set to 475+ in every visible place (`.mla-review-count`); old 400+, 424+ and 47 figures removed.
- Completed and tested: `/diary/` app removed from the repository and from all navigation. Archive delivered privately to the owner.
- Completed: robots.txt rebuilt from current vendor crawler documentation (search allowed; GPTBot and ClaudeBot disallowed).
- Completed: legal-guide bylines (publisher, principal, jurisdiction, date, disclaimer, practice-page link); Article schema `about`, `datePublished`.
- Completed: Person schema enriched (knowsAbout, workLocation, telephone); WebSite alternate names.
- Completed: `llms.txt`, IndexNow key and submit script, `scripts/seo_check.py`.
- Completed: project memory: `CLAUDE.md` and `docs/MLA-*.md`.
- Completed and tested: restored the About-page portrait (it had been replaced by the logo in the first round).
- Owner decisions: 4.9-star rating text confirmed; Google-Extended allowed; guide bylines stay "Published by" for now.
- Awaiting authorization: draft PR #1 (https://github.com/aqilnawaz-sketch/businesswebsite/pull/1), pending the owner's legal review.
- Not yet verified: all live behaviour (awaiting merge).

## 2026-11-10 — Developer Implementation Order (first SEO round)
- Rebuilt criminal, family, property, civil and NAB pages (previously homepage copies); new inheritance page. Awaiting legal review.
- 10 duplicate URLs turned into redirect stubs; canonicals normalised to trailing slash; sitemap regenerated; 404 page.
- One JSON-LD graph per page; AggregateRating removed; wrong schema phone number fixed.
- Removed the 711 KB embedded logo from every page; descriptive image names and alt text; lazy loading; mobile CSS for inner pages.
- Founder Member and Owner/Principal roles stated on the homepage and About page.

## 2026-11-10 — Promo video
- `promo-video/`: 22-second HyperFrames promo (rendered MP4 included). Disallowed in robots.txt.

## 2026-11-19 — "best / top / behtareen" search wording (PR #28)
- Added visible, neutral search-term wording to all 9 English practice pages, all 9 Urdu practice pages, /lawyer-bahawalpur/ and /advocate-bahawalpur/ (20 pages).
- Covers: best/top/top 10/top 3 lawyer & advocate in Bahawalpur, good lawyer, achha/behtareen wakeel, and per-area Roman Urdu (khula ka wakeel, talaq ka wakeel, zamanat ka wakeel, faujdari wakeel, zameen/property ka wakeel, virasat ka wakeel, writ ka wakeel, PECA/NAB ka wakeel) plus Urdu equivalents.
- Compliance (PBC Rule 135): wording describes what people search for; every block says no page can tell who is best for a case and links to the choosing guide. No self-praise. Visible text only (no hidden keywords).
- Locked paragraphs untouched; design unchanged; seo_check 0 issues.

## 2026-11-19 — more search terms (PR #30)
- Criminal (EN/UR): cheque bounce (489-F PPC), murder/qatl (302 PPC), narcotics (CNSA 1997), anti-terrorism (ATC).
- Family (EN/UR): court marriage, jahez (dowry articles), haq mehr.
- Hubs: legal advisor / legal adviser / قانونی مشیر, attorney, vakil / wakil, lawyer phone number.
- Contact page: visible "Lawyer phone number in Bahawalpur / وکیل کا نمبر" line.
- /lawyer-bahawalpur/: nearby towns line (Ahmadpur East, Lodhran, Hasilpur, Yazman, Khairpur Tamewali, Rahim Yar Khan, Bahawalnagar).
- Same neutral style as PR #28/#29; no self-praise; visible text only.
- Also in PR #30: "Common case types" line (EN + UR) on all 9 practice pages (e.g. 302/324/365-A/420/489-F PPC, CNSA, Arms Ordinance, ATA; khula, nafaqa, haq mehr, jahez, custody; qabza, intiqal, haq shufa, hiba; succession certificate, wasiyat; PEEDA 2006; Article 199 writs; PECA s.16/20/21; NAO 1999, PCA 1947).
- Logo (owner decision 19 Nov 2026): plain version without "Experience 27+ Years" / "Results that Matter" band. New images/mian-law-associates-logo-plain.(webp|jpg); schema "logo" now points to it; header logo-128 regenerated from it. Original file kept unchanged.
- PR #32 (final sweep): criminal (rape/zina/509/336-B/PPWVA 2016/trafficking + 406/384/354/498-A/319, bijli chori, ishtihari, remand, juvenile, sulh, jail appeal), family (jactitation, nikahnama correction, NADRA divorce certificate, hizanat, guardianship certificate, jahez list), civil (s.39 SRA, accounts, malicious prosecution, Banking Court, Consumer Court, insurance, drafting), property (girdawari/jamabandi, tatima, housing societies, BDA, illegal construction, verification), inheritance (warasat nama, FRC, 498-A, deceased's salary/GP fund/pension), service (WAPDA/Railways/banks/universities, leave encashment, Civil Servants Acts), constitutional (quashment, writs vs police/FIA/NAB inquiries, universities/boards, harassment petitions), cyber (s.26A/24/13/14 PECA, SIM, impersonation, PECA courts), NAB/FIA (assets beyond means, misuse of authority, FIA banking/anti-corruption, AMLA 2010, freezing, trials/appeals). Full list: docs/MLA-KEYWORD-MAP.md.

## 2026-11-22 — Natural search-term wording (keyword-stuffing risk removed)
- 20 pages (9 EN practice, 2 EN hubs, 9 UR practice): each "People also search for …" list replaced by one natural sentence that keeps the page's main "best … lawyer in Bahawalpur" term (Urdu: first quoted term kept). "No page can tell you who is best" + choosing-guide link unchanged.
- /lawyer-bahawalpur/: removed the duplicate nearby-towns sentence (the towns stay in the Courts and Forums section).
- Long-term search-term policy added to docs/MLA-KEYWORD-MAP.md. CLAUDE.md review note corrected to 480+.
- Locked paragraphs, design and case-type lines untouched; seo_check 0 issues.
- Same PR: one new FAQ on each of the 9 English and 9 Urdu practice pages: "How do I find a good <area> lawyer in Bahawalpur?" / «بہاولپور میں … کا اچھا وکیل کیسے تلاش کریں؟». Answer = Bar Council enrolment, right court, written fee, read the wakalatnama, "no page can tell you who is best", link to the choosing guide. English FAQs added to FAQPage schema. Covers "good / achha" wording naturally alongside the "best" sentence (policy rule 4). Owner approval required (FAQ protocol).
- Same PR: docs/MLA-SEARCH-PHRASE-REGISTER.md (internal, not published) lists every phrase family (best/good/top/achha × lawyer/advocate/wakeel × case type × place) with its one home page and how it is covered. "Best" sentences now carry the main pair per area (e.g. "the best lawyer for khula or family cases", "the best FIA or cyber crime lawyer"); Urdu equivalents updated.
- Same PR (final check): removed the separate "Related matters include…" / «متعلقہ معاملات» list paragraphs from the 9 EN and 9 UR practice pages (one short case-types sentence per page remains). Sitemap lastmod set to 2026-11-22 for the 20 changed pages. robots.txt unchanged (already correct). seo_check 0 issues; all JSON-LD parses; no noindex; canonicals present.

## 2026-11-23 — Lodhran restored (evidence: GBP search "best lawyer in lodhran district")
- /lawyer-bahawalpur/: Lodhran added to the existing "Clients come from…" sentence (no new sentence or list). Register log updated with GBP keyword data. seo_check 0 issues.
