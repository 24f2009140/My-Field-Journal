import './styles/tokens.css';
import './styles/book.css';
import './styles/pages.css';

import { PageFlip } from 'page-flip';
import { siteConfig } from './config/siteConfig.js';
import { renderAllPages } from './pages/renderPages.js';

const TOTAL_PAGES = siteConfig.book.totalPages;
const BOOK_ASPECT_RATIO = 0.74; // classic book page width / height
const MOBILE_BREAKPOINT = 768;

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

const pagesMarkup = renderAllPages();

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
  const isMobile = vw < MOBILE_BREAKPOINT;

  if (isMobile) {
    const availW = Math.max(260, vw - 24);
    const availH = Math.max(360, vh - 28);
    let pageH = availH;
    let pageW = pageH * BOOK_ASPECT_RATIO;
    if (pageW > availW) {
      pageW = availW;
      pageH = pageW / BOOK_ASPECT_RATIO;
    }
    return { width: Math.floor(pageW), height: Math.floor(pageH), isMobile: true };
  }

  // Laptop / Desktop / Landscape tablet: always force 2-page spread inside viewport
  const availW = Math.max(600, vw - 96);
  const availH = Math.max(380, vh - 36);
  let pageH = availH;
  let pageW = pageH * BOOK_ASPECT_RATIO;

  if (pageW * 2 > availW) {
    pageW = availW / 2;
    pageH = pageW / BOOK_ASPECT_RATIO;
  }

  return { width: Math.floor(pageW), height: Math.floor(pageH), isMobile: false };
}

let pageFlip = null;
let isFlipping = false;
let lastDims = computeBookDimensions();

function getPageLabel(index) {
  if (index === 0) return 'Cover: The Story of Me';
  if (index === 1) return 'Contents';
  if (index === TOTAL_PAGES - 1) return 'Back Cover';
  const ch = siteConfig.chapters.find((c) => c.pageIndex === index);
  return ch ? `Chapter ${ch.number}: ${ch.title}` : `Page ${index}`;
}

function updateState(currentIndex) {
  const safeIndex = Math.max(0, Math.min(TOTAL_PAGES - 1, currentIndex));
  const isMobile = window.innerWidth < MOBILE_BREAKPOINT;

  if (isMobile) {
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

  const buttons = drawerChapterList.querySelectorAll('.drawer-link');
  buttons.forEach((btn) => {
    const idx = Number(btn.dataset.drawerFlip);
    const active =
      isMobile || safeIndex === 0 || safeIndex >= TOTAL_PAGES - 1
        ? idx === safeIndex
        : idx === safeIndex || idx === safeIndex + 1;
    btn.classList.toggle('is-active', active);
  });

  srAnnouncer.textContent = getPageLabel(safeIndex);
}

function initPageFlip(startPage = 0) {
  const dims = computeBookDimensions();
  lastDims = dims;
  isFlipping = false;

  // Rebuild DOM container cleanly when initializing or crossing breakpoint
  const existing = document.getElementById('flipbook');
  let mount = existing;
  if (pageFlip) {
    pageFlip.destroy();
    mount = document.createElement('div');
    mount.id = 'flipbook';
    mount.className = 'flipbook';
    mount.setAttribute('aria-label', 'The Story of Me by Anirudh Vadrevu');
    bookPositioner.appendChild(mount);
  }

  mount.innerHTML = pagesMarkup;
  mount.style.width = dims.isMobile ? `${dims.width}px` : `${dims.width * 2}px`;
  mount.style.height = `${dims.height}px`;
  bookPositioner.style.setProperty('--page-w', `${dims.width}px`);

  pageFlip = new PageFlip(mount, {
    width: dims.width,
    height: dims.height,
    size: 'fixed',
    minWidth: 260,
    maxWidth: 960,
    minHeight: 360,
    maxHeight: 1200,
    startPage,
    drawShadow: true,
    maxShadowOpacity: 0.44,
    showCover: true,
    // Force 2-page spread on laptops/desktops (>= 768px), single page on mobile
    usePortrait: dims.isMobile,
    mobileScrollSupport: false,
    flippingTime: prefersReducedMotion ? 80 : 780,
    autoSize: false,
    // Critical: disable automatic corner pull / curl on hover
    showPageCorners: false,
    swipeDistance: 36,
    clickEventForward: true,
    useMouseEvents: true,
  });

  pageFlip.loadFromHTML(mount.querySelectorAll('.page-sheet'));

  pageFlip.on('changeState', (event) => {
    isFlipping = event.data === 'flipping';
  });

  pageFlip.on('flip', (event) => {
    updateState(event.data);
  });

  pageFlip.on('changeOrientation', () => {
    updateState(pageFlip.getCurrentPageIndex());
  });

  mount.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-flip-to]');
    if (!trigger) return;
    event.preventDefault();
    event.stopPropagation();
    const target = Number(trigger.dataset.flipTo);
    if (Number.isFinite(target)) {
      safeFlipTo(target);
    }
  });

  mount.addEventListener('pointerdown', (event) => {
    if (event.target.closest('a, button')) {
      event.stopPropagation();
    }
  });

  updateState(startPage);
}

function safeFlipNext() {
  if (!pageFlip || isFlipping) return;
  if (pageFlip.getCurrentPageIndex() >= TOTAL_PAGES - 1) return;
  pageFlip.flipNext();
}

function safeFlipPrev() {
  if (!pageFlip || isFlipping) return;
  if (pageFlip.getCurrentPageIndex() <= 0) return;
  pageFlip.flipPrev();
}

function safeFlipTo(targetIndex) {
  if (!pageFlip || isFlipping) return;
  const target = Math.max(0, Math.min(TOTAL_PAGES - 1, targetIndex));
  if (pageFlip.getCurrentPageIndex() === target) return;
  pageFlip.flip(target);
}

initPageFlip(0);

// Edge controls
btnPrev.addEventListener('click', safeFlipPrev);
btnNext.addEventListener('click', safeFlipNext);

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

// Horizontal trackpad / mouse wheel scrolling to turn pages (1 turn per swipe)
let wheelAccum = 0;
let wheelCooldown = false;
let wheelResetTimer = null;

document.addEventListener(
  'wheel',
  (event) => {
    if (!indexDrawer.hidden) return;
    const absX = Math.abs(event.deltaX);
    const absY = Math.abs(event.deltaY);
    if (absX < 6 || absX <= absY) return;

    event.preventDefault();
    if (wheelCooldown || isFlipping) return;

    wheelAccum += event.deltaX;
    window.clearTimeout(wheelResetTimer);
    wheelResetTimer = window.setTimeout(() => {
      wheelAccum = 0;
    }, 180);

    if (Math.abs(wheelAccum) >= 45) {
      if (wheelAccum > 0) {
        safeFlipNext();
      } else {
        safeFlipPrev();
      }
      wheelAccum = 0;
      wheelCooldown = true;
      window.setTimeout(() => {
        wheelCooldown = false;
      }, 650);
    }
  },
  { passive: false },
);

// Resize handler: rebuild cleanly on meaningful viewport or breakpoint change
let resizeTimer = null;

window.addEventListener('resize', () => {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(() => {
    const next = computeBookDimensions();
    const crossedMode = next.isMobile !== lastDims.isMobile;
    const resizedMeaningfully =
      Math.abs(next.width - lastDims.width) >= 16 ||
      Math.abs(next.height - lastDims.height) >= 16;

    if (!crossedMode && !resizedMeaningfully) return;

    const current = pageFlip ? pageFlip.getCurrentPageIndex() : 0;
    initPageFlip(current);
  }, 160);
});
