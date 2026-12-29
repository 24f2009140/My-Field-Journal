import { siteConfig } from '../config/siteConfig.js';

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function pageHeader(chapterNumber, chapterTitle) {
  return `
    <div class="page-head">
      <span class="page-head__chapter">Chapter ${escapeHtml(chapterNumber)}</span>
      <span>${escapeHtml(chapterTitle)}</span>
    </div>
  `;
}

function pageFooter(pageNumber) {
  return `
    <div class="page-foot">
      <span>${escapeHtml(pageNumber)}</span>
    </div>
  `;
}

function renderCover() {
  const { book } = siteConfig;
  const titleLines = book.titleLines
    .map((line) => `<span class="cover-title__line">${escapeHtml(line)}</span>`)
    .join('');

  return `
    <section class="page-sheet page-sheet--cover" data-density="hard" data-page-index="0" aria-label="Cover: The Story of Me">
      <div class="page-inner">
        <div class="cover-layout">
          <div class="cover-top-rule" aria-hidden="true"></div>

          <div class="cover-title-block">
            <h1 class="cover-title">${titleLines}</h1>
          </div>

          <div class="cover-byline">
            <span class="cover-by">${escapeHtml(book.attribution)}</span>
            <p class="cover-author">${escapeHtml(book.author)}</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderContents() {
  const itemsHtml = siteConfig.chapters
    .map(
      (chapter) => `
      <li class="toc-item">
        <button type="button" class="toc-btn" data-flip-to="${chapter.pageIndex}">
          <span class="toc-btn__num">${escapeHtml(chapter.number)}</span>
          <span class="toc-btn__middle">
            <span class="toc-btn__title">${escapeHtml(chapter.title)}</span>
            <span class="toc-btn__leader" aria-hidden="true"></span>
          </span>
          <span class="toc-btn__page">${escapeHtml(chapter.pageNumber)}</span>
        </button>
      </li>
    `,
    )
    .join('');

  return `
    <section class="page-sheet" data-page-index="1" aria-label="Contents">
      <div class="page-inner">
        <h2 class="contents-title">Contents</h2>
        <ul class="toc-list">
          ${itemsHtml}
        </ul>
      </div>
    </section>
  `;
}

function renderChapter01Author() {
  const { author } = siteConfig;
  const portraitHtml = author.portrait.url
    ? `<img class="author-portrait-img" src="${escapeHtml(author.portrait.url)}" alt="${escapeHtml(author.portrait.alt)}" loading="eager" />`
    : `
      <div class="portrait-placeholder">
        <p class="portrait-placeholder__label">Portrait</p>
        <p class="portrait-placeholder__path">${escapeHtml(author.portrait.placeholderPath)}</p>
      </div>
    `;

  const bioHtml = author.bio
    .map((p) => `<p class="body-copy">${escapeHtml(p)}</p>`)
    .join('');

  const eduHtml = author.education
    .map(
      (item) => `
      <li>
        <p class="education-degree">${escapeHtml(item.degree)}</p>
        <p class="education-school">${escapeHtml(item.institution)}</p>
      </li>
    `,
    )
    .join('');

  return `
    <section class="page-sheet" data-page-index="2" aria-label="Chapter 01: The Author">
      <div class="page-inner">
        ${pageHeader('01', 'The Author')}

        <div class="author-portrait-frame">
          ${portraitHtml}
        </div>

        <h2 class="author-name">${escapeHtml(author.name)}</h2>
        <div class="author-bio">
          ${bioHtml}
        </div>

        <div class="education-section">
          <h3 class="education-section__title">Education</h3>
          <ul class="education-list">
            ${eduHtml}
          </ul>
        </div>

        ${pageFooter('01')}
      </div>
    </section>
  `;
}

function renderChapter02Workshop() {
  const groupsHtml = siteConfig.workshop
    .map(
      (group) => `
      <div class="workshop-group">
        <h3 class="workshop-group__label">${escapeHtml(group.label)}</h3>
        <ul class="workshop-items">
          ${group.items.map((item) => `<li class="workshop-item">${escapeHtml(item)}</li>`).join('')}
        </ul>
      </div>
    `,
    )
    .join('');

  return `
    <section class="page-sheet" data-page-index="3" aria-label="Chapter 02: The Workshop">
      <div class="page-inner">
        ${pageHeader('02', 'The Workshop')}
        <h2 class="chapter-title">The Workshop</h2>

        <div class="workshop-list">
          ${groupsHtml}
        </div>

        ${pageFooter('02')}
      </div>
    </section>
  `;
}

function renderChapter03SelectedWorks() {
  const worksHtml = siteConfig.projects
    .map((project) => {
      const repoHtml = project.repoUrl
        ? `<a class="work-link" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">Repository</a>`
        : '';
      const statusHtml = project.status
        ? `<span class="work-status">${escapeHtml(project.status)}</span>`
        : '';

      return `
      <article class="work-entry">
        <div class="work-entry__head">
          <h3 class="work-entry__name">${escapeHtml(project.name)}</h3>
          ${repoHtml || statusHtml}
        </div>
        <p class="work-entry__sub">${escapeHtml(project.fullName)}</p>
        <p class="work-entry__desc">${escapeHtml(project.description)}</p>
      </article>
    `;
    })
    .join('');

  return `
    <section class="page-sheet" data-page-index="4" aria-label="Chapter 03: Selected Works">
      <div class="page-inner">
        ${pageHeader('03', 'Selected Works')}
        <h2 class="chapter-title">Selected Works</h2>

        <div class="works-list">
          ${worksHtml}
        </div>

        ${pageFooter('03')}
      </div>
    </section>
  `;
}

function renderChapter04ResearchInterests() {
  const itemsHtml = siteConfig.researchInterests
    .map(
      (item) => `
      <article class="research-entry">
        <h3 class="research-entry__title">${escapeHtml(item.title)}</h3>
        <p class="research-entry__desc">${escapeHtml(item.description)}</p>
      </article>
    `,
    )
    .join('');

  return `
    <section class="page-sheet" data-page-index="5" aria-label="Chapter 04: Research Interests">
      <div class="page-inner">
        ${pageHeader('04', 'Research Interests')}
        <h2 class="chapter-title">Research Interests</h2>

        <div class="research-list">
          ${itemsHtml}
        </div>

        ${pageFooter('04')}
      </div>
    </section>
  `;
}

function renderChapter05Explorations() {
  const itemsHtml = siteConfig.explorations
    .map(
      (item) => `
      <article class="exploration-entry">
        <h3 class="exploration-entry__title">${escapeHtml(item.title)}</h3>
        <p class="exploration-entry__desc">${escapeHtml(item.description)}</p>
      </article>
    `,
    )
    .join('');

  return `
    <section class="page-sheet" data-page-index="6" aria-label="Chapter 05: Current Explorations">
      <div class="page-inner">
        ${pageHeader('05', 'Current Explorations')}
        <h2 class="chapter-title">Current Explorations</h2>

        <div class="exploration-list">
          ${itemsHtml}
        </div>

        ${pageFooter('05')}
      </div>
    </section>
  `;
}

function renderBackCover() {
  const linksHtml = siteConfig.links
    .map(
      (link) => `
      <a class="back-link-row" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
        <span class="back-link-row__label">${escapeHtml(link.label)}</span>
        <span class="back-link-row__handle">${escapeHtml(link.handle)}</span>
        <span class="back-link-row__arrow" aria-hidden="true">&#8599;</span>
      </a>
    `,
    )
    .join('');

  return `
    <section class="page-sheet page-sheet--back" data-density="hard" data-page-index="7" aria-label="Back cover">
      <div class="page-inner">
        <div class="back-cover-layout">
          <h2 class="back-cover-title">The Story of Me</h2>
          <nav class="back-links" aria-label="Links">
            ${linksHtml}
          </nav>
          <p class="back-credit">By ${escapeHtml(siteConfig.book.author)}</p>
        </div>
      </div>
    </section>
  `;
}

export function renderAllPages() {
  return [
    renderCover(),
    renderContents(),
    renderChapter01Author(),
    renderChapter02Workshop(),
    renderChapter03SelectedWorks(),
    renderChapter04ResearchInterests(),
    renderChapter05Explorations(),
    renderBackCover(),
  ].join('');
}
