/* ============================================================
   TAQNIA CNC — site script (shared by the Arabic + English pages)
   The page text and the gallery cards are plain HTML (written by
   build.py). This file adds behaviour: filters, "load more",
   the photo viewer (with swipe on phones) and the menu.
   ============================================================ */

const LANG = document.documentElement.lang === 'ar' ? 'ar' : 'en';
const UI = {
  en: { photo: 'Photo' },
  ar: { photo: 'صورة' }
}[LANG];

/* ---------- 1) GALLERY ---------- */
const grid = document.getElementById('workGrid');
const cards = [...grid.querySelectorAll('.work-card')];
const filters = document.getElementById('workFilters');
const chips = [...filters.querySelectorAll('.chip')];
const loadMoreBtn = document.getElementById('loadMoreBtn');
const INITIAL_COUNT = 18;
const LOAD_MORE_COUNT = 24;
let activeFilter = 'all';
let visibleCount = INITIAL_COUNT;

function applyView(){
  let matches = 0;
  cards.forEach(card => {
    const matchesFilter = activeFilter === 'all' || card.dataset.category === activeFilter;
    card.hidden = !matchesFilter || ++matches > visibleCount;
  });
  loadMoreBtn.hidden = matches <= visibleCount;
}

grid.addEventListener('click', event => {
  const link = event.target.closest('.work-card__photo');
  if(!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const visiblePhotos = cards.filter(card => !card.hidden).flatMap(card => {
    const caption = card.querySelector('.work-card__caption').textContent;
    return [...card.querySelectorAll('.work-card__photo')].map(photo => ({
      link: photo, src: photo.href, caption
    }));
  });
  openLightbox(visiblePhotos, visiblePhotos.findIndex(photo => photo.link === link));
});

chips.forEach(chip => {
  chip.hidden = chip.dataset.filter !== 'all' && !cards.some(card => card.dataset.category === chip.dataset.filter);
});
filters.hidden = chips.every(chip => chip.dataset.filter === 'all' || chip.hidden);
filters.addEventListener('click', event => {
  const chip = event.target.closest('.chip');
  if(!chip) return;
  chips.forEach(button => {
    button.classList.toggle('is-active', button === chip);
    button.setAttribute('aria-pressed', String(button === chip));
  });
  activeFilter = chip.dataset.filter;
  visibleCount = INITIAL_COUNT;
  applyView();
});
loadMoreBtn.addEventListener('click', () => {
  const previous = new Set(cards.filter(card => !card.hidden));
  visibleCount += LOAD_MORE_COUNT;
  applyView();
  cards.find(card => !card.hidden && !previous.has(card))?.querySelector('.work-card__photo').focus();
});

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
  lightboxImg.parentElement.scrollTo(0, 0);
  lightboxImg.classList.remove('is-zoomed');
  lightboxCaption.textContent = item.caption;
  const multi = lightboxList.length > 1;
  lightboxPrev.style.display = multi ? 'flex' : 'none';
  lightboxNext.style.display = multi ? 'flex' : 'none';
  lightboxDots.querySelectorAll('.lightbox__dot').forEach((d, i) => d.classList.toggle('is-active', i === lightboxIndex));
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
  lightboxImg.removeAttribute('src');
  lastFocusedEl?.focus();
}
const showPrev = () => { lightboxIndex = (lightboxIndex - 1 + lightboxList.length) % lightboxList.length; renderLightbox(); };
const showNext = () => { lightboxIndex = (lightboxIndex + 1) % lightboxList.length; renderLightbox(); };

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', ev => { if(ev.target === lightbox) closeLightbox(); });
lightboxPrev.addEventListener('click', showPrev);
lightboxNext.addEventListener('click', showNext);
lightboxImg.addEventListener('click', () => {
  if(!lightboxImg.classList.contains('is-zoomed')){
    lightboxImg.style.setProperty('--zoom-width', (lightboxImg.clientWidth * 2.1) + 'px');
  }
  lightboxImg.classList.toggle('is-zoomed');
  lightboxImg.parentElement.scrollTo(0, 0);
});
document.addEventListener('keydown', ev => {
  if(!lightbox.classList.contains('is-open')) return;
  if(ev.key === 'Escape') closeLightbox();
  if(ev.key === 'Tab'){
    const buttons = [...lightbox.querySelectorAll('button')].filter(button => button.getClientRects().length);
    const first = buttons[0], last = buttons.at(-1);
    if(ev.shiftKey && document.activeElement === first){
      ev.preventDefault();
      last.focus();
    } else if(!ev.shiftKey && document.activeElement === last){
      ev.preventDefault();
      first.focus();
    }
  }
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

applyView();
