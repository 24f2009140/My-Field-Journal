/**
 * Book configuration for The Story of Me, by Anirudh Vadrevu.
 *
 * Portrait: place your photo at src/assets/author-portrait.jpg,
 * import it below, and assign it to author.portrait.url.
 *
 * Project URLs: replace repoUrl: null with a verified repository URL.
 */

export const siteConfig = {
  book: {
    title: 'THE STORY OF ME',
    titleLines: ['THE STORY', 'OF ME'],
    author: 'Anirudh Vadrevu',
    attribution: 'By',
    totalPages: 8,
  },

  author: {
    name: 'Anirudh Vadrevu',
    portrait: {
      url: null,
      alt: 'Portrait of Anirudh Vadrevu',
      placeholderPath: 'src/assets/author-portrait.jpg',
    },
    bio: [
      'I build small, focused software tools and study computer science, mathematics, and data science.',
      'This book is a direct record of my background, technical tools, projects, and ongoing areas of study.',
    ],
    education: [
      {
        degree: 'B.Tech CSE (AI & ML)',
        institution: 'JNTUH College of Engineering, Manthani',
      },
      {
        degree: 'BS Degree in Data Science',
        institution: 'IIT Madras',
      },
    ],
  },

  /**
   * Actual chapters only.
   * Cover (pageIndex 0) and Contents (pageIndex 1) are introductory pages
   * and are intentionally excluded from the chapter list.
   */
  chapters: [
    {
      number: '01',
      title: 'The Author',
      pageNumber: '01',
      pageIndex: 2,
    },
    {
      number: '02',
      title: 'The Workshop',
      pageNumber: '02',
      pageIndex: 3,
    },
    {
      number: '03',
      title: 'Selected Works',
      pageNumber: '03',
      pageIndex: 4,
    },
    {
      number: '04',
      title: 'Research Interests',
      pageNumber: '04',
      pageIndex: 5,
    },
    {
      number: '05',
      title: 'Current Explorations',
      pageNumber: '05',
      pageIndex: 6,
    },
  ],

  workshop: [
    {
      label: 'Languages',
      items: ['Python', 'JavaScript', 'C', 'HTML', 'CSS'],
    },
    {
      label: 'Frameworks and Development',
      items: ['Flask', 'Vue', 'SQLAlchemy'],
    },
    {
      label: 'Databases and Tools',
      items: ['SQLite', 'Git', 'Bash'],
    },
  ],

  projects: [
    {
      name: 'O.R.B.I.T.',
      fullName: 'Organized Retrieval & Briefing Intelligence Terminal',
      description:
        'A personal assistant project exploring email intelligence, deterministic information extraction, task identification, and daily briefings.',
      status: null,
      repoUrl: null,
    },
    {
      name: 'Scriblr',
      fullName: 'Diagram Markup Language (.sblr)',
      description:
        'A custom diagram markup language with a .sblr extension and a hybrid rendering approach.',
      status: null,
      repoUrl: null,
    },
    {
      name: 'Tasklet',
      fullName: 'Windows Calendar Widget',
      description:
        'A lightweight Windows calendar widget using a public iCal feed.',
      status: null,
      repoUrl: null,
    },
    {
      name: 'YonderX',
      fullName: 'Local Agent Concept',
      description:
        'A personal local-agent concept with controlled access to connected services.',
      status: null,
      repoUrl: null,
    },
  ],

  researchInterests: [
    {
      title: 'Post-Quantum Cryptography',
      description:
        'Cryptographic primitives resilient to quantum adversaries, mathematical foundations, and practical transition trade-offs.',
    },
    {
      title: 'Quantum Random Number Generation',
      description:
        'QRNG principles, entropy sources, extraction algorithms, and statistical verification methods.',
    },
    {
      title: 'Machine Learning',
      description:
        'Statistical learning theory, modelling foundations, and applied data science.',
    },
  ],

  explorations: [
    {
      title: 'Deterministic information extraction',
      description:
        'Structuring email content, tasks, and daily summaries using predictable rules alongside personal assistant workflows in O.R.B.I.T.',
    },
    {
      title: 'Hybrid diagram rendering',
      description:
        'Designing readable plain-text diagram syntax and rendering paths through Scriblr (.sblr).',
    },
    {
      title: 'Controlled local automation',
      description:
        'Studying how a local personal agent can interact with connected services under explicit permission boundaries through YonderX.',
    },
    {
      title: 'Quantum-era randomness and cryptography',
      description:
        'Ongoing reading and experimentation in post-quantum schemes and QRNG algorithms.',
    },
  ],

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
