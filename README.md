# Taqnia CNC — Website Guide

Plain HTML/CSS/JS. No frameworks. Open `index.html` in a browser to preview.

## Files
| File | What it is |
|---|---|
| `index.html` | **Arabic** page (the main page of the site) |
| `en/index.html` | **English** page |
| `projects.js` | **Your jobs** — the only file you edit to add work |
| `build.py` | Writes your jobs (photos + captions) into both pages' HTML |
| `script.js` / `style.css` | Behaviour and design |
| `sitemap.xml`, `robots.txt` | For Google / Bing / AI search |
| `assets/` | Logos, your photo, `og-ar.jpg` / `og-en.jpg` (the card shown when the link is shared on Facebook / WhatsApp), `work/` (job photos) |

## Adding jobs (3 steps)
1. Put the photos in `assets/work/` (descriptive names, ~1600px wide, under ~200KB).
2. Copy a block in `projects.js` and fill it in (keep the "double quotes" and commas).
3. Run `python3 build.py` — this writes every caption into the HTML so Google, Facebook,
   WhatsApp and AI tools can read it without running JavaScript.

Forgot step 3? Visitors still see the new job (the page draws it from `projects.js`);
only search engines see it later. Don't have Python? Just send me the photos and
captions and I'll rebuild it.

## Editing text
Text is written directly in the HTML (that is what lets Google and AI read it).
Change a sentence in **both** `index.html` (Arabic) and `en/index.html` (English).

## Domain
The files assume `https://taqniacnc.com`. If you buy a different domain, search & replace it in
`index.html`, `en/index.html`, `sitemap.xml`, `robots.txt`.

## Publishing
Netlify (drag the folder onto netlify.com/drop), GitHub Pages, or any shared hosting
(upload the folder contents to `public_html`).
