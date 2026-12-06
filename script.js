/* ============================================================
   TAQNIA CNC — site script (shared by the Arabic + English pages)
   The page text and the gallery cards are plain HTML (written by
   build.py). This file adds behaviour: filters, "load more",
   the photo viewer (with swipe on phones) and the menu.
   ============================================================ */

const LANG = document.documentElement.lang === 'ar' ? 'ar' : 'en';
const BASE = document.documentElement.dataset.base || '';

const UI = {
  en: { wood:'Woodworking', metal:'Metalworking', more:'Load More', none:"That's all for now", view:'View photos', photo:'Photo' },
  ar: { wood:'نجارة', metal:'حدادة', more:'عرض المزيد', none:'هذه كل النماذج حاليًا', view:'عرض الصور', photo:'صورة' }
}[LANG];

const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const captionOf = p => (LANG === 'ar' ? p.captionAr : p.captionEn) || '';

/* ---------- 1) GALLERY ----------
   Normally the cards already exist in the HTML (build.py wrote them), so
   crawlers see every caption. If projects.js was edited but build.py was not
   run, the signature differs and we draw the cards from projects.js instead. */
const grid = document.getElementById('workGrid');
const withPhotos = projects.filter(p => p.images && p.images.length);

function signature(){
  const s = withPhotos.map(p => [p.id, p.category, p.images.join(','), captionOf(p)].join('|')).join('\n');
  let h = 5381;
  for(let i = 0; i < s.length; i++) h = (Math.imul(h, 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(16);
}

function cardHTML(p){
  const cap = esc(captionOf(p));
  const tag = p.category === 'woodworking' ? UI.wood : UI.metal;
  const badge = p.images.length > 1
    ? `<span class="work-card__count"><svg viewBox="0 0 16 16" width="11" height="11" fill="currentColor" style="vertical-align:-1px;margin-inline-end:3px" aria-hidden="true"><path d="M2 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4z"/><path d="M0 6a2 2 0 0 1 2-2v7a2 2 0 0 0 2 2h7a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6z" opacity=".5"/></svg>${p.images.length}</span>`
    : '';
  return `<figure class="work-card" data-id="${p.id}" data-category="${esc(p.category)}" data-images="${esc(p.images.join('|'))}">` +
    `<div class="work-card__media is-clickable" tabindex="0" role="button" aria-label="${esc(UI.view)}: ${cap}">` +
    `<span class="work-card__tag">${tag}</span>` +
    `<img src="${BASE + esc(p.images[0])}" alt="${cap}" width="800" height="600" loading="lazy" decoding="async">${badge}</div>` +
    `<figcaption class="work-card__body"><p class="work-card__caption">${cap}</p></figcaption></figure>`;
}

if(grid && grid.dataset.sig !== signature()) grid.innerHTML = withPhotos.map(cardHTML).join('\n');

const PAGE_SIZE = 9;
let activeFilter = 'all';
let visibleCount = PAGE_SIZE;
const loadMoreBtn = document.getElementById('loadMoreBtn');
const allCards = () => grid ? [...grid.querySelectorAll('.work-card')] : [];

function applyView(){
  const match = allCards().filter(c => activeFilter === 'all' || c.dataset.category === activeFilter);
  allCards().forEach(c => { c.hidden = true; });
  match.slice(0, visibleCount).forEach(c => { c.hidden = false; });
  if(loadMoreBtn){
    const done = visibleCount >= match.length;
    loadMoreBtn.hidden = match.length <= PAGE_SIZE;
    loadMoreBtn.textContent = done ? UI.none : UI.more;
    loadMoreBtn.disabled = done;
    loadMoreBtn.style.opacity = done ? '.4' : '1';
    loadMoreBtn.style.cursor = done ? 'default' : 'pointer';
  }
}

function openFromCard(card){
  const list = []; let start = 0;
  allCards().filter(c => !c.hidden).forEach(c => {
    if(c === card) start = list.length;
    const caption = c.querySelector('.work-card__caption').textContent;
    c.dataset.images.split('|').forEach(src => list.push({ src: BASE + src, caption }));
  });
  openLightbox(list, start);
}

allCards().forEach(card => {
  const media = card.querySelector('.work-card__media');
  media.addEventListener('click', () => openFromCard(card));
  media.addEventListener('keydown', ev => { if(ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); openFromCard(card); } });
});

document.getElementById('workFilters')?.addEventListener('click', ev => {
  const btn = ev.target.closest('.chip');
  if(!btn) return;
  document.querySelectorAll('#workFilters .chip').forEach(c => c.classList.remove('is-active'));
  btn.classList.add('is-active');
  activeFilter = btn.dataset.filter;
  visibleCount = PAGE_SIZE;
  applyView();
});
loadMoreBtn?.addEventListener('click', () => { visibleCount += PAGE_SIZE; applyView(); });

/* ---------- 2) PHOTO VIEWER ---------- */
const lightbox        = document.getElementById('lightbox');
const lightboxImg     = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose   = document.getElementById('lightboxClose');
const lightboxPrev    = document.getElementById('lightboxPrev');
const lightboxNext    = document.getElementById('lightboxNext');
const lightboxDots    = document.getElementById('lightboxDots');

let lightboxList = [], lightboxIndex = 0, lastFocusedEl = null;

function renderLightbox(){
  const item = lightboxList[lightboxIndex];
  if(!item) return;
  lightboxImg.src = item.src;
  lightboxImg.alt = item.caption;
  lightboxImg.classList.remove('is-zoomed');
  lightboxCaption.textContent = item.caption;
  const multi = lightboxList.length > 1;
  lightboxPrev.style.display = multi ? 'flex' : 'none';
  lightboxNext.style.display = multi ? 'flex' : 'none';
  lightboxDots.querySelectorAll('.lightbox__dot').forEach((d, i) => d.classList.toggle('is-active', i === lightboxIndex));
  if(multi){ new Image().src = lightboxList[(lightboxIndex + 1) % lightboxList.length].src; }   // warm the next photo
}

function buildDots(){
  lightboxDots.innerHTML = lightboxList.length > 1 && lightboxList.length <= 10
    ? lightboxList.map((_, i) => `<button class="lightbox__dot" data-i="${i}" aria-label="${UI.photo} ${i + 1}"></button>`).join('')
    : '';
  lightboxDots.querySelectorAll('.lightbox__dot').forEach(d =>
    d.addEventListener('click', () => { lightboxIndex = parseInt(d.dataset.i, 10); renderLightbox(); }));
}

function openLightbox(list, startIndex){
  if(!list || !list.length) return;
  lightboxList = list;
  lightboxIndex = startIndex;
  lastFocusedEl = document.activeElement;
  buildDots();
  renderLightbox();
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  lightboxClose.focus();
}
function closeLightbox(){
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lightboxImg.classList.remove('is-zoomed');
  if(lastFocusedEl) lastFocusedEl.focus();
}
const showPrev = () => { lightboxIndex = (lightboxIndex - 1 + lightboxList.length) % lightboxList.length; renderLightbox(); };
const showNext = () => { lightboxIndex = (lightboxIndex + 1) % lightboxList.length; renderLightbox(); };

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', ev => { if(ev.target === lightbox) closeLightbox(); });
lightboxPrev.addEventListener('click', showPrev);
lightboxNext.addEventListener('click', showNext);
lightboxImg.addEventListener('click', () => lightboxImg.classList.toggle('is-zoomed'));
document.addEventListener('keydown', ev => {
  if(!lightbox.classList.contains('is-open')) return;
  if(ev.key === 'Escape') closeLightbox();
  if(ev.key === 'ArrowLeft')  (LANG === 'ar') ? showNext() : showPrev();
  if(ev.key === 'ArrowRight') (LANG === 'ar') ? showPrev() : showNext();
});

// swipe between photos on phones (disabled while a photo is zoomed, so you can pan it)
let touchX = 0, touchY = 0;
lightbox.addEventListener('touchstart', ev => { touchX = ev.touches[0].clientX; touchY = ev.touches[0].clientY; }, { passive: true });
lightbox.addEventListener('touchend', ev => {
  if(lightboxImg.classList.contains('is-zoomed') || lightboxList.length < 2) return;
  const dx = ev.changedTouches[0].clientX - touchX, dy = ev.changedTouches[0].clientY - touchY;
  if(Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
  const goNext = (LANG === 'ar') ? dx > 0 : dx < 0;
  goNext ? showNext() : showPrev();
}, { passive: true });

/* ---------- 3) UI ---------- */
const navEl = document.querySelector('.nav');
const burger = document.getElementById('navBurger');
burger?.addEventListener('click', () => {
  const open = navEl.classList.toggle('is-open');
  burger.setAttribute('aria-expanded', open ? 'true' : 'false');
});
document.querySelectorAll('.nav__links a').forEach(a => a.addEventListener('click', () => {
  navEl.classList.remove('is-open');
  burger?.setAttribute('aria-expanded', 'false');
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(en => { if(en.isIntersecting){ en.target.classList.add('is-visible'); revealObserver.unobserve(en.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

applyView();
