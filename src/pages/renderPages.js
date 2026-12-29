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

const linkIcons = {
  GitHub: `<svg class="back-link-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>`,
  LinkedIn: `<svg class="back-link-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
  Kaggle: `<svg class="back-link-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.285.18.046.149.034.255-.036.315l-6.555 6.344 6.836 8.507c.095.104.117.208.07.358Z"/></svg>`,
};

function renderBackCover() {
  const linksHtml = siteConfig.links
    .map(
      (link) => `
      <a class="back-link-row" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
        <span class="back-link-icon-wrap">${linkIcons[link.label] || ''}</span>
        <span class="back-link-body">
          <span class="back-link-row__label">${escapeHtml(link.label)}</span>
          <span class="back-link-row__handle">${escapeHtml(link.handle)}</span>
        </span>
        <span class="back-link-row__arrow" aria-hidden="true">&#8599;</span>
      </a>
    `,
    )
    .join('');

  return `
    <section class="page-sheet page-sheet--back" data-density="hard" data-page-index="7" aria-label="Back cover">
      <div class="page-inner">
        <div class="back-cover-layout">
          <div class="back-top">
            <div class="cover-top-rule" aria-hidden="true"></div>
            <h2 class="back-cover-title">THE STORY<br /><span>OF ME</span></h2>
          </div>

          <nav class="back-links" aria-label="Profile links">
            ${linksHtml}
          </nav>

          <div class="back-bottom">
            <span class="cover-by">By</span>
            <p class="back-credit">${escapeHtml(siteConfig.book.author)}</p>
          </div>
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
