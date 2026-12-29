import { siteConfig } from '../config/siteConfig.js';
import {
  coverPlateSvg,
  portraitPlaceholderSvg,
  workshopDiagramSvg,
  orbitEmblemSvg,
  calendarMarkSvg,
  latticeSketchSvg,
  colophonSealSvg,
} from './illustrations.js';

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function folioHeader(sectionLabel, rightLabel = 'FIELD JOURNAL · VOL. 01') {
  return `
    <div class="folio-head">
      <span class="folio-head__accent">${escapeHtml(sectionLabel)}</span>
      <span>${escapeHtml(rightLabel)}</span>
    </div>
  `;
}

function folioFooter(pageNumber, leftLabel = 'ANIRUDH VADREVU') {
  return `
    <div class="folio-foot">
      <span>${escapeHtml(leftLabel)}</span>
      <span class="folio-foot__num">${escapeHtml(pageNumber)}</span>
    </div>
  `;
}

function renderProjectMeta(project) {
  const statusHtml = project.status
    ? `<span class="work-status">${escapeHtml(project.status)}</span>`
    : '';

  const repoHtml = project.repoUrl
    ? `<a class="work-link" href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer">Repository ↗</a>`
    : `<span class="work-placeholder" title="Add verified URL in src/config/siteConfig.js">[ ${escapeHtml(project.repoPlaceholder)} ]</span>`;

  return `<div class="work-meta-row">${statusHtml}${repoHtml}</div>`;
}

function renderPage01Cover() {
  const { publication } = siteConfig;
  const linesHtml = publication.titleLines
    .map((line, i) =>
      i === publication.titleLines.length - 1
        ? `<span class="cover-title__line cover-title__line--accent">${escapeHtml(line)}</span>`
        : `<span class="cover-title__line">${escapeHtml(line)}</span>`,
    )
    .join('');

  return `
    <section class="page-sheet page-sheet--cover" data-density="hard" data-page-index="0" aria-label="Page 01: Cover">
      <div class="page-inner">
        <div class="cover-frame">
          <div class="cover-frame__inner">
            <div class="cover-meta">
              <span>FIELD JOURNAL</span>
              <span class="cover-meta__vol">${escapeHtml(publication.editionCode)}</span>
            </div>

            <div class="cover-center">
              <h1 class="cover-title">${linesHtml}</h1>
              <hr class="cover-rule" />
              <p class="cover-subtitle">${escapeHtml(publication.subtitle)}</p>
              ${coverPlateSvg}
            </div>

            <div class="cover-author-block">
              <div>
                <span class="cover-author-label">${escapeHtml(publication.volume)} · ${escapeHtml(publication.localeLine)}</span>
                <p class="cover-author-name">${escapeHtml(publication.author)}</p>
              </div>
              <button type="button" class="cover-open-btn" data-flip-to="1">
                Open volume →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderPage02Index() {
  const itemsHtml = siteConfig.chapters
    .map(
      (chapter) => `
      <li class="toc-item">
        <button type="button" class="toc-btn" data-flip-to="${chapter.pageIndex}">
          <span class="toc-btn__num">${escapeHtml(chapter.number)}</span>
          <span class="toc-btn__content">
            <span class="toc-btn__row">
              <span class="toc-btn__title">${escapeHtml(chapter.title)}</span>
              <span class="toc-btn__leader" aria-hidden="true"></span>
            </span>
            <span class="toc-btn__desc">${escapeHtml(chapter.description)}</span>
          </span>
          <span class="toc-btn__page">${escapeHtml(chapter.pageNumber)}</span>
        </button>
      </li>
    `,
    )
    .join('');

  return `
    <section class="page-sheet" data-page-index="1" aria-label="Page 02: Index">
      <div class="page-inner">
        ${folioHeader('INDEX')}
        <div class="index-hero">
          <div>
            <p class="page-kicker">TABLE OF CONTENTS</p>
            <h2 class="page-title index-title">Contents</h2>
          </div>
          <span class="index-numeral" aria-hidden="true">i.</span>
        </div>

        <ul class="toc-list">
          ${itemsHtml}
        </ul>

        <div class="reading-note">
          <p class="reading-note__label">READING NOTE</p>
          <p class="reading-note__text">
            Select any chapter above to turn directly to its leaf. You may also drag page corners, swipe on touch screens, or use the left and right arrow keys.
          </p>
        </div>

        ${folioFooter('02', 'CONTENTS')}
      </div>
    </section>
  `;
}

function renderPage03Author() {
  const { author } = siteConfig;
  const portraitHtml = author.portrait.url
    ? `<img class="author-portrait-img" src="${escapeHtml(author.portrait.url)}" alt="${escapeHtml(author.portrait.alt)}" loading="eager" />`
    : `
      <div class="portrait-placeholder">
        <span class="portrait-placeholder__tag">Portrait Placeholder</span>
        ${portraitPlaceholderSvg}
        <p class="portrait-placeholder__note">
          Replace with real photograph at<br />
          <strong>${escapeHtml(author.portrait.placeholderNote)}</strong><br />
          and import in src/config/siteConfig.js.
        </p>
      </div>
    `;

  const bioHtml = author.bio
    .map((paragraph) => `<p class="page-prose">${escapeHtml(paragraph)}</p>`)
    .join('');

  const eduHtml = author.education
    .map(
      (item) => `
      <li>
        <p class="education-item__degree">${escapeHtml(item.degree)}</p>
        <p class="education-item__school">${escapeHtml(item.institution)}</p>
      </li>
    `,
    )
    .join('');

  return `
    <section class="page-sheet" data-page-index="2" aria-label="Page 03: The Author">
      <div class="page-inner">
        ${folioHeader('CHAPTER 03 · THE AUTHOR')}

        <figure class="author-portrait-wrap" style="margin:0 0 12px;">
          <div class="author-portrait-frame">
            ${portraitHtml}
          </div>
          <figcaption class="portrait-caption">${escapeHtml(author.portrait.caption)}</figcaption>
        </figure>

        <h2 class="page-title author-name">${escapeHtml(author.name)}</h2>
        <div class="author-bio">
          ${bioHtml}
        </div>

        <div class="education-block">
          <p class="education-block__label">EDUCATION</p>
          <ul class="education-list">
            ${eduHtml}
          </ul>
        </div>

        ${folioFooter('03', 'THE AUTHOR')}
      </div>
    </section>
  `;
}

function renderPage04Workshop() {
  const { workshop } = siteConfig;
  const groupsHtml = workshop.groups
    .map(
      (group) => `
      <div class="inventory-band">
        <div class="inventory-band__meta">
          <span class="inventory-band__code">SECT. ${escapeHtml(group.code)}</span>
          <h3 class="inventory-band__label" style="margin:0;">${escapeHtml(group.label)}</h3>
        </div>
        <ul class="inventory-items">
          ${group.items.map((item) => `<li class="inventory-item">${escapeHtml(item)}</li>`).join('')}
        </ul>
      </div>
    `,
    )
    .join('');

  return `
    <section class="page-sheet" data-page-index="3" aria-label="Page 04: The Workshop">
      <div class="page-inner">
        ${folioHeader('CHAPTER 04 · THE WORKSHOP')}

        <div class="workshop-head">
          <div>
            <p class="page-kicker">TECHNICAL INVENTORY</p>
            <h2 class="page-title workshop-title">The Workshop</h2>
          </div>
        </div>

        <p class="workshop-intro">
          A working specimen sheet of the languages, frameworks, and tools confirmed in day-to-day use.
        </p>

        <div class="inventory-groups">
          ${groupsHtml}
        </div>

        <div class="workshop-diagram">
          ${workshopDiagramSvg}
          <p class="workshop-diagram__caption">FIG. 02 — Stack orientation schematic</p>
        </div>

        <p class="workshop-note">${escapeHtml(workshop.note)}</p>

        ${folioFooter('04', 'THE WORKSHOP')}
      </div>
    </section>
  `;
}

function renderPage05SelectedWorks() {
  const [orbit, scriblr, tasklet, yonderx] = siteConfig.projects;

  return `
    <section class="page-sheet" data-page-index="4" aria-label="Page 05: Selected Works">
      <div class="page-inner">
        ${folioHeader('CHAPTER 05 · SELECTED WORKS')}

        <p class="page-kicker">PROJECT DOSSIER</p>
        <h2 class="page-title works-title">Selected Works</h2>

        <div class="works-layout">
          <!-- Featured entry: O.R.B.I.T. -->
          <article class="work-orbit">
            <div>
              <span class="work-index">NO. ${escapeHtml(orbit.index)} · FEATURED</span>
              <h3 class="work-name">${escapeHtml(orbit.name)}</h3>
              <p class="work-sub">${escapeHtml(orbit.subtitle)}</p>
              <p class="work-desc">${escapeHtml(orbit.description)}</p>
              ${renderProjectMeta(orbit)}
            </div>
            ${orbitEmblemSvg}
          </article>

          <!-- Split entry: Scriblr -->
          <article class="work-scriblr">
            <div class="sblr-specimen" aria-hidden="true">
              <span class="sblr-specimen__ext">EXAMPLE.SBLR</span>
              node A "Input"<br />
              node B "Parse"<br />
              A -&gt; B : hybrid
            </div>
            <div>
              <span class="work-index">NO. ${escapeHtml(scriblr.index)} · LANGUAGE</span>
              <h3 class="work-name work-name--compact">${escapeHtml(scriblr.name)}</h3>
              <p class="work-sub">${escapeHtml(scriblr.subtitle)}</p>
              <p class="work-desc">${escapeHtml(scriblr.description)}</p>
              ${renderProjectMeta(scriblr)}
            </div>
          </article>

          <!-- Paired lower entries: Tasklet + YonderX -->
          <div class="works-lower">
            <article class="work-tasklet">
              <div class="work-tasklet__head">
                <span class="work-index">NO. ${escapeHtml(tasklet.index)} · UTILITY</span>
                ${calendarMarkSvg}
              </div>
              <h3 class="work-name work-name--compact">${escapeHtml(tasklet.name)}</h3>
              <p class="work-sub">${escapeHtml(tasklet.subtitle)}</p>
              <p class="work-desc">${escapeHtml(tasklet.description)}</p>
              ${renderProjectMeta(tasklet)}
            </article>

            <article class="work-yonderx">
              <span class="work-index">NO. ${escapeHtml(yonderx.index)} · CONCEPT</span>
              <h3 class="work-name work-name--compact">${escapeHtml(yonderx.name)}</h3>
              <p class="work-sub">${escapeHtml(yonderx.subtitle)}</p>
              <p class="work-desc">${escapeHtml(yonderx.description)}</p>
              ${renderProjectMeta(yonderx)}
            </article>
          </div>
        </div>

        ${folioFooter('05', 'SELECTED WORKS')}
      </div>
    </section>
  `;
}

function renderPage06Unfinished() {
  const entriesHtml = siteConfig.research
    .map(
      (entry) => `
      <article class="research-entry">
        <span class="research-entry__roman" aria-hidden="true">${escapeHtml(entry.number)}</span>
        <div>
          <div class="research-entry__top">
            <h3 class="research-entry__title">${escapeHtml(entry.title)}</h3>
            <span class="research-entry__tag">${escapeHtml(entry.tag)}</span>
          </div>
          <p class="research-entry__note">${escapeHtml(entry.note)}</p>
        </div>
      </article>
    `,
    )
    .join('');

  return `
    <section class="page-sheet" data-page-index="5" aria-label="Page 06: Unfinished Chapters">
      <div class="page-inner">
        ${folioHeader('CHAPTER 06 · UNFINISHED CHAPTERS')}

        <div class="unfinished-head">
          <div>
            <p class="page-kicker">ONGOING INQUIRIES</p>
            <h2 class="page-title unfinished-title">Unfinished<br />Chapters</h2>
          </div>
          ${latticeSketchSvg}
        </div>

        <p class="unfinished-epigraph">
          Curiosity leaves the widest margins. Below are the subjects currently open on the desk—notes still forming, experiments still underway.
        </p>

        <div class="research-list">
          ${entriesHtml}
        </div>

        <div class="unfinished-disclaimer">
          NOTE — These entries represent active reading, study, and exploratory curiosity. They are not completed research papers or published claims.
        </div>

        ${folioFooter('06', 'UNFINISHED CHAPTERS')}
      </div>
    </section>
  `;
}

function renderPage07Colophon() {
  const linksHtml = siteConfig.links
    .map(
      (link) => `
      <a class="colophon-link-row" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">
        <span class="colophon-link-row__label">${escapeHtml(link.label)}</span>
        <span class="colophon-link-row__handle">${escapeHtml(link.handle)}</span>
        <span class="colophon-link-row__arrow" aria-hidden="true">↗</span>
      </a>
    `,
    )
    .join('');

  return `
    <section class="page-sheet page-sheet--colophon" data-density="hard" data-page-index="6" aria-label="Page 07: Colophon">
      <div class="page-inner">
        ${folioHeader('CHAPTER 07 · COLOPHON')}

        <div class="colophon-body">
          ${colophonSealSvg}

          <p class="colophon-closing">
            “Thank you for reading this small record of work in progress. Every volume remains open to revision.”
          </p>

          <nav class="colophon-links" aria-label="Author profile links">
            ${linksHtml}
          </nav>

          <div class="colophon-specs">
            <strong>${escapeHtml(siteConfig.publication.title)}</strong> · ${escapeHtml(siteConfig.publication.volume)}<br />
            Written &amp; maintained by <strong>${escapeHtml(siteConfig.author.name)}</strong><br />
            Set in Cormorant Garamond, Newsreader &amp; IBM Plex Mono<br />
            Bound digitally with StPageFlip · Hosted on GitHub Pages
          </div>
        </div>

        ${folioFooter('07', 'COLOPHON · END OF VOL. 01')}
      </div>
    </section>
  `;
}

export function renderAllPages() {
  return [
    renderPage01Cover(),
    renderPage02Index(),
    renderPage03Author(),
    renderPage04Workshop(),
    renderPage05SelectedWorks(),
    renderPage06Unfinished(),
    renderPage07Colophon(),
  ].join('');
}
