import './styles/tokens.css';
import './styles/book.css';
import './styles/pages.css';

import { PageFlip } from 'page-flip';
import { siteConfig } from './config/siteConfig.js';
import { renderAllPages } from './pages/renderPages.js';

const TOTAL_PAGES = siteConfig.publication.totalPages;

const flipbookEl = document.getElementById('flipbook');
const openingVeil = document.getElementById('opening-veil');
const btnHome = document.getElementById('btn-home');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnEdgePrev = document.getElementById('btn-edge-prev');
const btnEdgeNext = document.getElementById('btn-edge-next');
const pageIndicator = document.getElementById('page-indicator');
const chapterIndicator = document.getElementById('chapter-indicator');
const srAnnouncer = document.getElementById('sr-announcer');

const btnBookmark = document.getElementById('btn-bookmark');
const btnCloseDrawer = document.getElementById('btn-close-drawer');
const indexDrawer = document.getElementById('index-drawer');
const drawerBackdrop = document.getElementById('drawer-backdrop');
const drawerChapterList = document.getElementById('drawer-chapter-list');

// Mount the seven art-directed pages
flipbookEl.innerHTML = renderAllPages();

// Populate bookmark / index drawer
function renderDrawerLinks() {
  drawerChapterList.innerHTML = siteConfig.chapters
    .map(
      (ch) => `
      <li class="drawer-list__item">
        <button
          type="button"
          class="drawer-link"
          data-drawer-flip="${ch.pageIndex}"
        >
          <span class="drawer-link__num">${ch.number}</span>
          <span class="drawer-link__body">
            <span class="drawer-link__title">${ch.title}</span>
            <span class="drawer-link__desc">${ch.description}</span>
          </span>
          <span class="drawer-link__page">p. ${ch.pageNumber}</span>
        </button>
      </li>
    `,
    )
    .join('');
}

renderDrawerLinks();

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const pageFlip = new PageFlip(flipbookEl, {
  width: 470,
  height: 620,
  size: 'stretch',
  minWidth: 280,
  maxWidth: 490,
  minHeight: 400,
  maxHeight: 635,
  drawShadow: true,
  maxShadowOpacity: 0.46,
  showCover: true,
  usePortrait: true,
  mobileScrollSupport: false,
  flippingTime: prefersReducedMotion ? 80 : 820,
  autoSize: true,
  showPageCorners: true,
  swipeDistance: 28,
  clickEventForward: true,
  useMouseEvents: true,
});

const pageElements = flipbookEl.querySelectorAll('.page-sheet');
pageFlip.loadFromHTML(pageElements);

function pad2(n) {
  return String(n).padStart(2, '0');
}

function isPortraitMode() {
  return pageFlip.getOrientation() === 'portrait' || window.innerWidth <= 900;
}

function getChapterForIndex(index) {
  return siteConfig.chapters[index] || siteConfig.chapters[0];
}

function updateReaderUI(currentIndex) {
  const safeIndex = Math.max(0, Math.min(TOTAL_PAGES - 1, currentIndex));
  const portrait = isPortraitMode();

  // Compute readable spread indicator
  let label;
  let chapterText;
  if (portrait || safeIndex === 0) {
    const ch = getChapterForIndex(safeIndex);
    label = `Page ${pad2(safeIndex + 1)} of ${pad2(TOTAL_PAGES)}`;
    chapterText = ch.title;
  } else {
    // In desktop 2-page spread with showCover:true:
    // Spreads are (1,2), (3,4), (5,6)
    const leftIdx = safeIndex % 2 === 1 ? safeIndex : safeIndex - 1;
    const rightIdx = Math.min(leftIdx + 1, TOTAL_PAGES - 1);
    const leftCh = getChapterForIndex(leftIdx);
    const rightCh = getChapterForIndex(rightIdx);
    if (leftIdx === rightIdx) {
      label = `Page ${pad2(leftIdx + 1)} of ${pad2(TOTAL_PAGES)}`;
      chapterText = leftCh.title;
    } else {
      label = `Pages ${pad2(leftIdx + 1)}–${pad2(rightIdx + 1)} of ${pad2(TOTAL_PAGES)}`;
      chapterText = `${leftCh.title} / ${rightCh.title}`;
    }
  }

  pageIndicator.textContent = label;
  chapterIndicator.textContent = chapterText;
  srAnnouncer.textContent = `${label}: ${chapterText}`;

  const atStart = safeIndex <= 0;
  const atEnd = portrait
    ? safeIndex >= TOTAL_PAGES - 1
    : safeIndex >= TOTAL_PAGES - 2;

  btnPrev.disabled = atStart;
  btnEdgePrev.disabled = atStart;
  btnNext.disabled = atEnd;
  btnEdgeNext.disabled = atEnd;

  // Highlight active chapter(s) in drawer
  const drawerButtons = drawerChapterList.querySelectorAll('.drawer-link');
  drawerButtons.forEach((btn) => {
    const idx = Number(btn.dataset.drawerFlip);
    const active =
      portrait || safeIndex === 0
        ? idx === safeIndex
        : idx === safeIndex || idx === safeIndex + 1;
    btn.classList.toggle('is-active', active);
  });
}

function goToPage(targetIndex) {
  const safeTarget = Math.max(0, Math.min(TOTAL_PAGES - 1, targetIndex));
  const current = pageFlip.getCurrentPageIndex();
  if (current === safeTarget) {
    return;
  }
  pageFlip.flip(safeTarget);
}

// StPageFlip events
pageFlip.on('flip', (event) => {
  updateReaderUI(event.data);
});

pageFlip.on('changeOrientation', () => {
  updateReaderUI(pageFlip.getCurrentPageIndex());
});

// Initialize UI immediately
updateReaderUI(0);

// Navigation buttons
btnHome.addEventListener('click', () => goToPage(0));
btnPrev.addEventListener('click', () => pageFlip.flipPrev());
btnEdgePrev.addEventListener('click', () => pageFlip.flipPrev());
btnNext.addEventListener('click', () => pageFlip.flipNext());
btnEdgeNext.addEventListener('click', () => pageFlip.flipNext());

// Delegated clicks for in-page navigation buttons (Cover "Open volume", Page 02 Index)
flipbookEl.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-flip-to]');
  if (!trigger) return;
  event.preventDefault();
  event.stopPropagation();
  const target = Number(trigger.dataset.flipTo);
  if (Number.isFinite(target)) {
    goToPage(target);
  }
});

// Prevent StPageFlip from swallowing link clicks inside pages
flipbookEl.addEventListener('pointerdown', (event) => {
  if (event.target.closest('a, button')) {
    event.stopPropagation();
  }
});

// Bookmark drawer state
let lastFocusedBeforeDrawer = null;

function openDrawer() {
  lastFocusedBeforeDrawer = document.activeElement;
  indexDrawer.hidden = false;
  drawerBackdrop.hidden = false;
  btnBookmark.setAttribute('aria-expanded', 'true');
  const firstLink = indexDrawer.querySelector('.drawer-link');
  if (firstLink) firstLink.focus();
}

function closeDrawer() {
  indexDrawer.hidden = true;
  drawerBackdrop.hidden = true;
  btnBookmark.setAttribute('aria-expanded', 'false');
  if (lastFocusedBeforeDrawer && typeof lastFocusedBeforeDrawer.focus === 'function') {
    lastFocusedBeforeDrawer.focus();
  }
}

btnBookmark.addEventListener('click', () => {
  if (indexDrawer.hidden) {
    openDrawer();
  } else {
    closeDrawer();
  }
});

btnCloseDrawer.addEventListener('click', closeDrawer);
drawerBackdrop.addEventListener('click', closeDrawer);

drawerChapterList.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-drawer-flip]');
  if (!btn) return;
  const target = Number(btn.dataset.drawerFlip);
  closeDrawer();
  if (Number.isFinite(target)) {
    // Allow drawer close transition frame before flipping
    requestAnimationFrame(() => goToPage(target));
  }
});

// Keyboard navigation
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !indexDrawer.hidden) {
    closeDrawer();
    return;
  }

  // Ignore navigation keys when user is inside interactive inputs or drawer
  if (!indexDrawer.hidden) return;
  const tag = event.target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

  if (event.key === 'ArrowRight' || event.key === 'PageDown') {
    event.preventDefault();
    pageFlip.flipNext();
  } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
    event.preventDefault();
    pageFlip.flipPrev();
  } else if (event.key === 'Home') {
    event.preventDefault();
    goToPage(0);
  } else if (event.key === 'End') {
    event.preventDefault();
    goToPage(TOTAL_PAGES - 1);
  } else if (event.key.toLowerCase() === 'i' && !event.ctrlKey && !event.metaKey) {
    event.preventDefault();
    openDrawer();
  }
});

// Subtle opening veil dismissal
function dismissVeil() {
  if (!openingVeil) return;
  openingVeil.classList.add('is-hidden');
  window.setTimeout(() => {
    openingVeil.remove();
  }, 700);
}

window.addEventListener('load', () => {
  const delay = prefersReducedMotion ? 0 : 420;
  window.setTimeout(dismissVeil, delay);
});
