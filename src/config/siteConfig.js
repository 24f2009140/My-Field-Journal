/**
 * Central configuration for The Things I Have Yet to Figure Out — Volume 01.
 *
 * Update this single file to:
 * 1. Add your author portrait (see README.md for instructions).
 * 2. Wire verified repository URLs for each project.
 * 3. Adjust publication metadata or external profile links.
 */

export const siteConfig = {
  publication: {
    title: 'The Things I Have Yet to Figure Out',
    titleLines: ['THE THINGS', 'I HAVE YET', 'TO FIGURE', 'OUT'],
    author: 'Anirudh Vadrevu',
    volume: 'Volume 01',
    editionCode: 'VOL. 01',
    subtitle: 'Notes on software, systems, and open questions.',
    totalPages: 7,
    localeLine: 'MANTHANI · MADRAS',
  },

  /**
   * Author Portrait Configuration
   *
   * To add your real photograph:
   * 1. Place your image at: src/assets/author-portrait.jpg (or .webp / .png)
   *    Recommended aspect ratio: 4:5 (portrait), minimum 800x1000 px.
   * 2. Uncomment the import below and set `url: authorPortrait`.
   *
   * Example:
   *   import authorPortrait from '../assets/author-portrait.jpg';
   *   portrait: { url: authorPortrait, alt: 'Portrait of Anirudh Vadrevu', caption: '...' }
   */
  author: {
    name: 'Anirudh Vadrevu',
    portrait: {
      url: null, // Replace with imported image when ready
      alt: 'Portrait of Anirudh Vadrevu',
      caption: 'FIG. 01 — Author portrait placeholder. Add image via src/config/siteConfig.js.',
      placeholderNote: 'src/assets/author-portrait.jpg',
    },
    bio: [
      'I build small, deliberate software tools and spend my time studying the seams between computer science, mathematics, and data.',
      'This volume is kept as a working field journal: an honest record of the tools I use, the projects I am building, and the questions I have not yet answered.',
    ],
    education: [
      {
        degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
        institution: 'JNTUH College of Engineering, Manthani',
      },
      {
        degree: 'BS Degree in Data Science',
        institution: 'IIT Madras',
      },
    ],
  },

  /**
   * Table of Contents (Index)
   * `pageIndex` is 0-based for StPageFlip.
   */
  chapters: [
    {
      number: '01',
      title: 'Cover',
      description: 'Title leaf & edition record',
      pageNumber: '01',
      pageIndex: 0,
    },
    {
      number: '02',
      title: 'Index',
      description: 'Contents and navigation notes',
      pageNumber: '02',
      pageIndex: 1,
    },
    {
      number: '03',
      title: 'The Author',
      description: 'Portrait, biography & academic path',
      pageNumber: '03',
      pageIndex: 2,
    },
    {
      number: '04',
      title: 'The Workshop',
      description: 'Confirmed languages, frameworks & tools',
      pageNumber: '04',
      pageIndex: 3,
    },
    {
      number: '05',
      title: 'Selected Works',
      description: 'O.R.B.I.T., Scriblr, Tasklet & YonderX',
      pageNumber: '05',
      pageIndex: 4,
    },
    {
      number: '06',
      title: 'Unfinished Chapters',
      description: 'Ongoing inquiries & research interests',
      pageNumber: '06',
      pageIndex: 5,
    },
    {
      number: '07',
      title: 'Colophon',
      description: 'Correspondence, links & press notes',
      pageNumber: '07',
      pageIndex: 6,
    },
  ],

  /**
   * Confirmed Technical Inventory (no fabricated proficiency ratings)
   */
  workshop: {
    note: 'Catalogued here are only confirmed languages, frameworks, and tools used in practice. No ratings or speculative entries are included.',
    groups: [
      {
        code: 'A',
        label: 'Languages',
        items: ['Python', 'JavaScript', 'C', 'HTML', 'CSS'],
      },
      {
        code: 'B',
        label: 'Frameworks & Development',
        items: ['Flask', 'Vue', 'SQLAlchemy'],
      },
      {
        code: 'C',
        label: 'Databases & Tools',
        items: ['SQLite', 'Git', 'Bash'],
      },
    ],
  },

  /**
   * Selected Works
   *
   * Set `repoUrl` to a verified https://github.com/... link when confirmed.
   * While `null`, the publication renders an honest configuration placeholder.
   */
  projects: [
    {
      id: 'orbit',
      index: '01',
      name: 'O.R.B.I.T.',
      subtitle: 'Organized Retrieval & Briefing Intelligence Terminal',
      description:
        'A personal assistant project exploring email intelligence, deterministic information extraction, task identification, and daily briefings.',
      status: null, // Set only when verified (e.g., 'In active development')
      repoUrl: null, // Placeholder: add verified GitHub URL here
      repoPlaceholder: 'URL pending in siteConfig.js',
    },
    {
      id: 'scriblr',
      index: '02',
      name: 'Scriblr',
      subtitle: '.sblr Diagram Markup Language',
      description:
        'A custom diagram markup language using the .sblr extension with a hybrid rendering approach.',
      status: null,
      repoUrl: null,
      repoPlaceholder: 'URL pending in siteConfig.js',
    },
    {
      id: 'tasklet',
      index: '03',
      name: 'Tasklet',
      subtitle: 'Lightweight Windows Calendar Widget',
      description:
        'A minimal desktop calendar widget for Windows driven by a public iCal feed.',
      status: null,
      repoUrl: null,
      repoPlaceholder: 'URL pending in siteConfig.js',
    },
    {
      id: 'yonderx',
      index: '04',
      name: 'YonderX',
      subtitle: 'Local Personal Agent Concept',
      description:
        'A personal local-agent concept centered on controlled access to connected services.',
      status: null,
      repoUrl: null,
      repoPlaceholder: 'URL pending in siteConfig.js',
    },
  ],

  /**
   * Ongoing Research Interests & Explorations
   */
  research: [
    {
      number: 'I',
      title: 'Post-Quantum Cryptography',
      tag: 'OPEN INQUIRY',
      note: 'Exploring cryptographic primitives designed to withstand quantum adversaries, along with the mathematical structure and engineering trade-offs behind practical migration.',
    },
    {
      number: 'II',
      title: 'Quantum Random Number Generation',
      tag: 'ONGOING STUDY',
      note: 'Examining QRNG principles, entropy sources, randomness extraction algorithms, and statistical verification methods.',
    },
    {
      number: 'III',
      title: 'Machine Learning',
      tag: 'ACTIVE EXPLORATION',
      note: 'Continuing study and experimentation across statistical learning, modelling fundamentals, and applied data science.',
    },
  ],

  /**
   * Verified External Links
   */
  links: [
    {
      label: 'GitHub',
      handle: 'github.com/24f2009140',
      url: 'https://github.com/24f2009140',
    },
    {
      label: 'LinkedIn',
      handle: 'linkedin.com/in/the-anirudh-vadrevu',
      url: 'https://linkedin.com/in/the-anirudh-vadrevu',
    },
    {
      label: 'Kaggle',
      handle: 'kaggle.com/themaster112a',
      url: 'https://www.kaggle.com/themaster112a',
    },
  ],
};
