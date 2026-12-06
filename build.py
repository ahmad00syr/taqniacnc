#!/usr/bin/env python3
"""
Taqnia CNC - gallery builder.

Reads your jobs from projects.js and writes the gallery cards (photos + captions)
straight into index.html and en/index.html, so Google, Facebook, WhatsApp previews
and AI tools can read every caption without running JavaScript.

Run after you edit projects.js:      python3 build.py
(Needs only Python 3 - nothing to install.)
"""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
PAGES = {
    'ar': dict(file='index.html',    base='',    wood='نجارة',       metal='حدادة',       cap='captionAr', view='عرض الصور'),
    'en': dict(file='en/index.html', base='../', wood='Woodworking', metal='Metalworking', cap='captionEn', view='View photos'),
}
BADGE = ('<span class="work-card__count"><svg viewBox="0 0 16 16" width="11" height="11" fill="currentColor" '
         'style="vertical-align:-1px;margin-inline-end:3px" aria-hidden="true"><path d="M2 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4z"/>'
         '<path d="M0 6a2 2 0 0 1 2-2v7a2 2 0 0 0 2 2h7a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6z" opacity=".5"/></svg>{n}</span>')

def esc(s):  # same escaping as script.js
    return str(s).replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')

def load_projects():
    src = open(os.path.join(HERE, 'projects.js'), encoding='utf-8').read()
    m = re.search(r'const\s+projects\s*=\s*', src)
    if not m: sys.exit('projects.js: could not find "const projects = ["')
    start, end = src.index('[', m.end()), src.rindex(']')
    body = src[start:end + 1]
    body = re.sub(r'/\*.*?\*/', '', body, flags=re.S)
    body = re.sub(r'(?m)^\s*//.*$', '', body)
    body = re.sub(r',(\s*[\]}])', r'\1', body)          # forgive trailing commas
    try:
        data = json.loads(body)
    except json.JSONDecodeError as e:
        line = src[:start].count('\n') + body[:e.pos].count('\n') + 1
        sys.exit(f'projects.js: format problem near line {line}: {e.msg}\n'
                 'Tip: every key and every text needs "double quotes", and items are separated by commas.')
    return [p for p in data if p.get('images')]

def signature(projects, capkey):
    s = '\n'.join(f"{p['id']}|{p['category']}|{','.join(p['images'])}|{p.get(capkey, '')}" for p in projects)
    h = 5381
    for ch in s:
        h = ((h * 33) ^ ord(ch)) & 0xFFFFFFFF
    return format(h, 'x')

def card(p, cfg):
    cap = esc(p.get(cfg['cap'], ''))
    tag = cfg['wood'] if p['category'] == 'woodworking' else cfg['metal']
    badge = BADGE.format(n=len(p['images'])) if len(p['images']) > 1 else ''
    return (f'<figure class="work-card" data-id="{p["id"]}" data-category="{esc(p["category"])}" data-images="{esc("|".join(p["images"]))}">'
            f'<div class="work-card__media is-clickable" tabindex="0" role="button" aria-label="{esc(cfg["view"])}: {cap}">'
            f'<span class="work-card__tag">{tag}</span>'
            f'<img src="{cfg["base"]}{esc(p["images"][0])}" alt="{cap}" width="800" height="600" loading="lazy" decoding="async">{badge}</div>'
            f'<figcaption class="work-card__body"><p class="work-card__caption">{cap}</p></figcaption></figure>')

def main():
    projects = load_projects()
    for p in projects:
        for img in p['images']:
            if not os.path.exists(os.path.join(HERE, img)):
                print(f"  warning: job {p['id']}: photo not found -> {img}")
        for k in ('captionEn', 'captionAr'):
            if not p.get(k):
                print(f"  warning: job {p['id']}: missing {k}")
    for lang, cfg in PAGES.items():
        path = os.path.join(HERE, cfg['file'])
        html = open(path, encoding='utf-8').read()
        cards = '\n'.join(card(p, cfg) for p in projects)
        html, n = re.subn(r'(<!-- GALLERY:START -->).*?(<!-- GALLERY:END -->)',
                          lambda m: f'{m.group(1)}\n{cards}\n{m.group(2)}', html, flags=re.S)
        if n != 1: sys.exit(f'{cfg["file"]}: gallery markers not found')
        html = re.sub(r'(id="workGrid" data-sig=")[^"]*(")', lambda m: f'{m.group(1)}{signature(projects, cfg["cap"])}{m.group(2)}', html)
        open(path, 'w', encoding='utf-8').write(html)
    print(f'Gallery rebuilt: {len(projects)} job(s) written to index.html and en/index.html')

if __name__ == '__main__':
    main()
