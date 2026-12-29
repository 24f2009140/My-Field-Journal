import './styles/tokens.css';
import './styles/book.css';
import './styles/pages.css';

import { PageFlip } from 'page-flip';
import { siteConfig } from './config/siteConfig.js';
import { renderAllPages } from './pages/renderPages.js';

const TOTAL_PAGES = siteConfig.book.totalPages;
const BOOK_ASPECT_RATIO = 0.74; // classic book page width / height

const flipbookEl = document.getElementById('flipbook');
const bookPositioner = document.getElementById('book-positioner');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const srAnnouncer = document.getElementById('sr-announcer');

const btnBookmark = document.getElementById('btn-bookmark');
const btnCloseDrawer = document.getElementById('btn-close-drawer');
const indexDrawer = document.getElementById('index-drawer');
const drawerBackdrop = document.getElementById('drawer-backdrop');
const drawerChapterList = document.getElementById('drawer-chapter-list');

// Render book pages
flipbookEl.innerHTML = renderAllPages();

// Populate bookmark / contents drawer with actual chapters only
drawerChapterList.innerHTML = siteConfig.chapters
  .map(
    (ch) => `
    <li class="drawer-list__item">
      <button type="button" class="drawer-link" data-drawer-flip="${ch.pageIndex}">
        <span class="drawer-link__num">${ch.number}</span>
        <span class="drawer-link__title">${ch.title}</span>
        <span class="drawer-link__page">${ch.pageNumber}</span>
      </button>
    </li>
  `,
  )
  .join('');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function computeBookDimensions() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isMobile = vw <= 900;

  if (isMobile) {
    const availW = Math.max(260, vw - 28);
    const availH = Math.max(360, vh - 32);
    let pageH = availH;
    let pageW = pageH * BOOK_ASPECT_RATIO;
    if (pageW > availW) {
      pageW = availW;
      pageH = pageW / BOOK_ASPECT_RATIO;
    }
    return { width: Math.floor(pageW), height: Math.floor(pageH), isMobile: true };
  }

  // Desktop / laptop / landscape tablet: maximize book inside viewport
  const availW = Math.max(600, vw - 96);
  const availH = Math.max(420, vh - 40);
  let pageH = availH;
  let pageW = pageH * BOOK_ASPECT_RATIO;

  if (pageW * 2 > availW) {
    pageW = availW / 2;
    pageH = pageW / BOOK_ASPECT_RATIO;
  }

  return { width: Math.floor(pageW), height: Math.floor(pageH), isMobile: false };
}

const initialDims = computeBookDimensions();
bookPositioner.style.setProperty('--page-w', `${initialDims.width}px`);

const pageFlip = new PageFlip(flipbookEl, {
  width: initialDims.width,
  height: initialDims.height,
  size: 'fixed',
  minWidth: 260,
  maxWidth: 900,
  minHeight: 360,
  maxHeight: 1100,
  drawShadow: true,
  maxShadowOpacity: 0.44,
  showCover: true,
  usePortrait: true,
  mobileScrollSupport: false,
  flippingTime: prefersReducedMotion ? 80 : 780,
  autoSize: true,
  // Critical: disable automatic corner pull / curl on hover
  showPageCorners: false,
  swipeDistance: 36,
  clickEventForward: true,
  useMouseEvents: true,
});

pageFlip.loadFromHTML(flipbookEl.querySelectorAll('.page-sheet'));

let isFlipping = false;

function getPageLabel(index) {
  if (index === 0) return 'Cover: The Story of Me';
  if (index === 1) return 'Contents';
  if (index === TOTAL_PAGES - 1) return 'Back Cover';
  const ch = siteConfig.chapters.find((c) => c.pageIndex === index);
  return ch ? `Chapter ${ch.number}: ${ch.title}` : `Page ${index}`;
}

function updateState(currentIndex) {
  const safeIndex = Math.max(0, Math.min(TOTAL_PAGES - 1, currentIndex));
  const portrait = pageFlip.getOrientation() === 'portrait' || window.innerWidth <= 900;

  // Position closed front/back covers centered in viewport on desktop
  if (portrait) {
    bookPositioner.dataset.coverState = 'open';
  } else if (safeIndex === 0) {
    bookPositioner.dataset.coverState = 'front';
  } else if (safeIndex >= TOTAL_PAGES - 1) {
    bookPositioner.dataset.coverState = 'back';
  } else {
    bookPositioner.dataset.coverState = 'open';
  }

  btnPrev.disabled = safeIndex <= 0;
  btnNext.disabled = safeIndex >= TOTAL_PAGES - 1;

  // Highlight active chapter(s) in drawer
  const buttons = drawerChapterList.querySelectorAll('.drawer-link');
  buttons.forEach((btn) => {
    const idx = Number(btn.dataset.drawerFlip);
    const active =
      portrait || safeIndex === 0 || safeIndex >= TOTAL_PAGES - 1
        ? idx === safeIndex
        : idx === safeIndex || idx === safeIndex + 1;
    btn.classList.toggle('is-active', active);
  });

  srAnnouncer.textContent = getPageLabel(safeIndex);
}

function safeFlipNext() {
  if (isFlipping) return;
  const current = pageFlip.getCurrentPageIndex();
  if (current >= TOTAL_PAGES - 1) return;
  pageFlip.flipNext();
}

function safeFlipPrev() {
  if (isFlipping) return;
  const current = pageFlip.getCurrentPageIndex();
  if (current <= 0) return;
  pageFlip.flipPrev();
}

function safeFlipTo(targetIndex) {
  if (isFlipping) return;
  const target = Math.max(0, Math.min(TOTAL_PAGES - 1, targetIndex));
  if (pageFlip.getCurrentPageIndex() === target) return;
  pageFlip.flip(target);
}

pageFlip.on('changeState', (event) => {
  isFlipping = event.data === 'flipping';
});

pageFlip.on('flip', (event) => {
  updateState(event.data);
});

pageFlip.on('changeOrientation', () => {
  updateState(pageFlip.getCurrentPageIndex());
});

// Initial state
updateState(0);

// Edge controls
btnPrev.addEventListener('click', safeFlipPrev);
btnNext.addEventListener('click', safeFlipNext);

// In-page Contents chapter links
flipbookEl.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-flip-to]');
  if (!trigger) return;
  event.preventDefault();
  event.stopPropagation();
  const target = Number(trigger.dataset.flipTo);
  if (Number.isFinite(target)) {
    safeFlipTo(target);
  }
});

// Prevent StPageFlip from hijacking clicks on interactive links/buttons
flipbookEl.addEventListener('pointerdown', (event) => {
  if (event.target.closest('a, button')) {
    event.stopPropagation();
  }
});

// Bookmark / Contents drawer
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
    requestAnimationFrame(() => safeFlipTo(target));
  }
});

// Keyboard navigation
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !indexDrawer.hidden) {
    closeDrawer();
    return;
  }

  if (!indexDrawer.hidden) return;
  const tag = event.target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

  if (event.key === 'ArrowRight' || event.key === 'PageDown') {
    event.preventDefault();
    safeFlipNext();
  } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
    event.preventDefault();
    safeFlipPrev();
  } else if (event.key === 'Home') {
    event.preventDefault();
    safeFlipTo(0);
  } else if (event.key === 'End') {
    event.preventDefault();
    safeFlipTo(TOTAL_PAGES - 1);
  } else if (event.key.toLowerCase() === 'i' && !event.ctrlKey && !event.metaKey) {
    event.preventDefault();
    openDrawer();
  }
});

// Resize handler to preserve fullscreen book proportions
let resizeTimer = null;
let lastWidth = initialDims.width;
let lastHeight = initialDims.height;

window.addEventListener('resize', () => {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => {
    const dims = computeBookDimensions();
    if (Math.abs(dims.width - lastWidth) < 12 && Math.abs(dims.height - lastHeight) < 12) {
      return;
    }
    lastWidth = dims.width;
    lastHeight = dims.height;
    bookPositioner.style.setProperty('--page-w', `${dims.width}px`);

    const currentSettings = pageFlip.getSettings();
    currentSettings.width = dims.width;
    currentSettings.height = dims.height;
    pageFlip.update();
    updateState(pageFlip.getCurrentPageIndex());
  }, 150);
});
