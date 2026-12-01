"""Build the MLA chat bot's knowledge base from the website's own pages.

The bot may only answer from what the website already says (owner rule: no outside
legal content, no invented judgments). Run this after any page changes, then redeploy
the worker:   python3 chat-worker/build_kb.py && (cd chat-worker && npx wrangler deploy)

Output: chat-worker/kb.json  — a list of {url, title, lang, text} chunks, and
        chat-worker/dist/mla-chat-worker.js — worker.js with kb.json built in, as ONE file
        that can be pasted into the Cloudflare dashboard code editor (no Node.js needed).
"""
import glob, html, json, os, re

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
os.chdir(ROOT)
SKIP = ('promo-video/', 'node_modules/', 'chat-worker/', 'docs/', '404.html')
MAX = 1400  # characters per chunk


def clean(fragment):
    t = re.sub(r'<(br|/p|/li|/h[1-6]|/div|/tr)[^>]*>', '\n', fragment, flags=re.I)
    t = re.sub(r'<[^>]+>', ' ', t)
    t = html.unescape(t)
    t = re.sub(r'[ \t\xa0]+', ' ', t)
    t = re.sub(r'\s*\n\s*', '\n', t)
    return t.strip()


chunks = []
for f in sorted(glob.glob('**/index.html', recursive=True)):
    if f.startswith(SKIP):
        continue
    s = open(f, encoding='utf-8').read()
    if 'http-equiv="refresh"' in s:
        continue  # redirect stubs
    url = 'https://mlabwp.com.pk/' + (os.path.dirname(f) + '/' if os.path.dirname(f) else '')
    title = clean(re.search(r'<title>(.*?)</title>', s, re.S).group(1))
    lang = 'ur' if 'lang="ur"' in s[:300] else 'en'
    body = re.search(r'<body[^>]*>(.*)</body>', s, re.S).group(1)
    for tag in ('script', 'style', 'noscript', 'svg', 'header', 'nav', 'footer', 'form', 'iframe'):
        body = re.sub(r'<%s\b[^>]*>.*?</%s>' % (tag, tag), ' ', body, flags=re.S | re.I)
    # split into sections at h2/h3 so each chunk stays on one topic
    parts = re.split(r'(?=<h[23][\s>])', body, flags=re.I)
    for p in parts:
        text = clean(p)
        if len(text) < 80:
            continue
        while text:
            piece, text = text[:MAX], text[MAX:]
            if len(text) and '\n' in piece[MAX // 2:]:
                cut = piece.rfind('\n')
                text = piece[cut:] + text
                piece = piece[:cut]
            piece = piece.strip()
            if len(piece) >= 80:
                chunks.append({'url': url, 'title': title, 'lang': lang, 'text': piece})

# drop exact duplicates (repeated cards / panels)
seen, out = set(), []
for c in chunks:
    k = c['text'][:300]
    if k in seen:
        continue
    seen.add(k)
    out.append(c)

json.dump(out, open('chat-worker/kb.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'chunks,', sum(len(c['text']) for c in out), 'chars ->', 'chat-worker/kb.json')

os.makedirs('chat-worker/dist', exist_ok=True)
w = open('chat-worker/worker.js', encoding='utf-8').read()
w = w.replace("import KB from './kb.json';", 'const KB = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';')
open('chat-worker/dist/mla-chat-worker.js', 'w', encoding='utf-8').write(w)
print('single-file worker -> chat-worker/dist/mla-chat-worker.js')
