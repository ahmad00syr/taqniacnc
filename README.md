# Taqnia CNC website

The Arabic homepage is at `index.html`. The English homepage is at `en/index.html`. Both are static pages and can be opened directly in a browser.

## Add photos and edit captions

1. Copy JPG, JPEG or WebP photos into `assets/work/` and run `python build.py`.
2. Open `projects.js` and search for the filename. Fill in `captionEn` and `captionAr`. New photos start with blank captions. Set `category` to `woodworking` or `metalworking` if it should appear under a filter.
3. Save `projects.js` and run `python build.py` again to publish the captions into the Arabic and English gallery pages.

The builder adds new entries without replacing existing captions or photo groups. If you remove a photo from disk, its entry stays in `projects.js` so you can restore the photo later at the same path.

Each homepage shows the first 18 gallery cards in numeric filename order. Load more reveals up to 24 more cards per click. Originals load as visitors scroll and open in the photo viewer. The static gallery and original-photo links are available without JavaScript. You can omit the old `assets/work-thumbs/` folder from uploads.

## Publish

Upload the contents of this folder, preserving the folder structure, to your static host. The site URLs and sitemap use `https://taqniacnc.com`.
