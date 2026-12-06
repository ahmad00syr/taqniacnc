#!/usr/bin/env python3
"""Build both static galleries and sync editable captions from assets/work to projects.js."""

from html import escape
import json
from pathlib import Path
import re
from urllib.parse import quote


ROOT = Path(__file__).resolve().parent
WORK = ROOT / 'assets/work'
PROJECTS = ROOT / 'projects.js'
PROJECTS_HEADER = (
    '// Edit captionEn and captionAr here, then run python build.py.\n'
    '// New photos are added automatically with blank captions.\n'
    '// Set category to woodworking or metalworking, or leave it blank.\n'
    '// Multiple paths in images share the same captions.\n'
)
PROJECTS_ARRAY = re.compile(r'\bconst\s+projects\s*=\s*(\[.*\])\s*;?\s*$', re.S)
EXTENSIONS = {'.jpg', '.jpeg', '.webp'}
PAGES = {
    'ar': ('index.html', '', 'نجارة', 'حدادة', 'صورة من أعمالنا', 'الصورة'),
    'en': ('en/index.html', '../', 'Woodworking', 'Metalworking', 'Work gallery photo', 'Photo'),
}
MARKERS = re.compile(r'(<!-- GALLERY:START -->).*?(<!-- GALLERY:END -->)', re.S)
# Strip comments and trailing commas outside quoted strings only.
JSON_TOKENS = re.compile(r'"(?:\\.|[^"\\])*"|/\*.*?\*/|//[^\r\n]*|,(?=\s*[\]}])', re.S)


def load_projects():
    source = PROJECTS.read_text(encoding='utf-8-sig') if PROJECTS.exists() else 'const projects = [];'
    match = PROJECTS_ARRAY.search(source)
    if not match:
        raise SystemExit('projects.js: expected a const projects = [...] declaration')

    def parse_token(match):
        token = match.group()
        return token if token.startswith('"') else ' ' + '\n' * token.count('\n')

    try:
        return json.loads(JSON_TOKENS.sub(parse_token, match[1])), source, match.span(1)
    except json.JSONDecodeError as exc:
        raise SystemExit(f'projects.js: invalid metadata: {exc}') from exc


def photo_sort_key(path):
    parts = re.split(r'(\d+)', path.name.casefold())
    for index in range(1, len(parts), 2):
        parts[index] = int(parts[index])
    relative_path = path.relative_to(WORK).as_posix()
    return parts, relative_path.casefold(), relative_path


def gather_cards(projects):
    photos = {
        file.relative_to(ROOT).as_posix(): file
        for file in sorted(WORK.rglob('*'), key=photo_sort_key)
        if file.is_file() and file.suffix.lower() in EXTENSIONS
    }
    cards = []
    for project in projects:
        images = []
        for path in project.get('images', []):
            if path in photos:
                images.append(photos.pop(path))
            elif not (ROOT / path).is_file():
                print(f'Warning: missing project photo: {path}')
        if images:
            cards.append((project, images))
    next_id = max((p.get('id') for p in projects if type(p.get('id')) is int), default=0) + 1
    additions = []
    for number, (image_path, photo) in enumerate(photos.items(), next_id):
        project = {
            'id': number,
            'category': '',
            'images': [image_path],
            'captionEn': '',
            'captionAr': '',
        }
        additions.append(project)
        cards.append((project, [photo]))
    cards.sort(key=lambda card: photo_sort_key(card[1][0]))
    return cards, additions


def save_projects(projects, additions, source, bounds):
    start, end = bounds
    # Keep the existing entries and their formatting, including any comments.
    # Append after the final object's closing brace (comments may follow it).
    if projects:
        significant = [
            token for token in re.finditer(
                r'"(?:\\.|[^"\\])*"|/\*.*?\*/|//[^\r\n]*|\}', source[start:end], re.S
            ) if token.group() == '}'
        ]
        insert = start + significant[-1].end()
        delimiter = ',\n\n'
    else:
        insert = start + 1
        delimiter = '\n'
    blocks = [json.dumps(project, ensure_ascii=False, indent=2) for project in additions]
    added = ',\n\n'.join('\n'.join('  ' + line for line in block.splitlines()) for block in blocks)
    updated = source[:insert] + delimiter + added + source[insert:]
    if not projects:
        updated = updated[:insert + len(delimiter) + len(added)] + '\n' + updated[insert + len(delimiter) + len(added):]
    old_header = (
        '// Optional metadata for the static gallery. Photos in assets/work are discovered\n'
        '// automatically. Run python build.py after adding photos or editing this file.\n'
        '// Each entry can group multiple images and supply Arabic and English captions.\n'
    )
    if updated.startswith(old_header):
        updated = PROJECTS_HEADER + updated[len(old_header):]
    elif updated.startswith('const projects'):
        updated = PROJECTS_HEADER + updated
    PROJECTS.write_text(updated, encoding='utf-8')


def card(project, photos, lang, config, number):
    _, base, wood, metal, fallback, photo_label = config
    category = project.get('category', '')
    tag = {'woodworking': wood, 'metalworking': metal}.get(category)
    tag_html = f'<span class="work-card__tag">{tag}</span>' if tag else ''
    caption = escape(project.get('caption' + lang.title()) or '')
    alt = caption or f'{fallback} {number}'
    urls = [base + quote(photo.relative_to(ROOT).as_posix()) for photo in photos]
    related = ' '.join(
        f'<a class="work-card__photo" href="{url}">{photo_label} {index}</a>'
        for index, url in enumerate(urls[1:], 2)
    )
    hide_caption = '' if caption or related else ' hidden'
    return (
        f'<figure class="work-card" data-category="{escape(category)}">'
        f'<a class="work-card__media is-clickable work-card__photo" href="{urls[0]}">{tag_html}'
        f'<img src="{urls[0]}" alt="{alt}" width="800" height="600" loading="lazy" decoding="async"></a>'
        f'<figcaption class="work-card__body"{hide_caption}><p class="work-card__caption">{caption}</p>{related}</figcaption></figure>'
    )


def main():
    projects, source, bounds = load_projects()
    cards, additions = gather_cards(projects)
    pages = {}
    for lang, config in PAGES.items():
        path = ROOT / config[0]
        html = path.read_text(encoding='utf-8')
        markup = '\n'.join(
            card(project, photos, lang, config, number)
            for number, (project, photos) in enumerate(cards, 1)
        )
        html, count = MARKERS.subn(lambda m: f'{m[1]}\n{markup}\n{m[2]}', html)
        if count != 1:
            raise SystemExit(f'{config[0]}: expected one gallery marker pair')
        pages[path] = html
    if additions:
        save_projects(projects, additions, source, bounds)
        print(f'Added {len(additions)} new photo entries with blank captions to projects.js.')
    for path, html in pages.items():
        path.write_text(html, encoding='utf-8')
    print(f'Gallery rebuilt: {sum(len(photos) for _, photos in cards)} photos across {len(cards)} cards.')


if __name__ == '__main__':
    main()
