import authorPortrait from '../assets/author-portrait.jpg';

/**
 * Book configuration for The Story of Me, by Anirudh Vadrevu.
 *
 * Portrait: replace src/assets/author-portrait.jpg to update the photo.
 * Project URLs: replace repoUrl: null with a verified repository URL.
 */

export const siteConfig = {
  book: {
    title: 'THE STORY OF ME',
    titleLines: ['THE STORY', 'OF ME'],
    author: 'Anirudh Vadrevu',
    attribution: 'By',
    totalPages: 6,
  },

  author: {
    name: 'Anirudh Vadrevu',
    portrait: {
      url: authorPortrait,
      alt: 'Portrait of Anirudh Vadrevu',
      placeholderPath: 'src/assets/author-portrait.jpg',
    },
    bio: [
      'I build small, focused software tools and study computer science, mathematics, and data science.',
      'This book is a direct record of my background, technical toolkit, selected projects, and ongoing interests.',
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
    interests: [
      'Post-Quantum Cryptography',
      'Quantum Random Number Generation',
      'Machine Learning',
    ],
  },

  /**
   * Actual chapters only.
   * Cover (pageIndex 0) and Contents (pageIndex 1) are introductory pages
   * and are excluded from the chapter list.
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
      title: 'Technical Toolkit',
      pageNumber: '02',
      pageIndex: 3,
    },
    {
      number: '03',
      title: 'Selected Works',
      pageNumber: '03',
      pageIndex: 4,
    },
  ],

  toolkit: {
    languages: ['Python', 'JavaScript', 'C', 'HTML', 'CSS'],
    frameworks: ['Flask', 'Vue.js', 'SQLAlchemy'],
    databasesAndData: [
      'SQLite',
      'SQLAlchemy ORM (not a database)',
      'Relational database fundamentals',
      'Data modelling and querying',
    ],
    tools: [
      'Git',
      'GitHub',
      'Bash',
      'Windows development environment',
      'Antigravity',
      'Claude on Web',
    ],
    applicationDevelopment: {
      summary:
        'Work spanning full-stack web applications, data-backed services, and frontend interfaces.',
      areas: [
        { label: 'Flask-based web applications', note: null },
        { label: 'SQLAlchemy-backed applications', note: null },
        { label: 'Vue-based frontend development', note: null },
        { label: 'REST API integration', note: null },
        { label: 'Authentication and JWT-based application workflows', note: null },
        {
          label: 'Background task processing with Redis and Celery',
          note: 'Exploring / learning',
        },
      ],
    },
  },

  projects: [
    {
      id: 'orbit',
      name: 'O.R.B.I.T.',
      subtitle: 'Organized Retrieval & Briefing Intelligence Terminal',
      description:
        'A personal assistant project exploring email intelligence, deterministic information extraction, task identification, and daily briefings. Planned features remain under active exploration.',
      focus: [
        'Android development',
        'Local language model experimentation',
        'Deterministic extraction pipelines',
        'Email information processing',
        'Task and deadline identification',
      ],
      status: 'Status pending confirmation',
      repoUrl: null,
    },
    {
      id: 'scriblr',
      name: 'Scriblr',
      subtitle: 'Custom diagram markup language (.sblr)',
      description:
        'A custom diagram markup language using the .sblr extension with a hybrid rendering approach.',
      focus: [
        'Custom syntax',
        'Diagram representation',
        'Rendering architecture',
        'Dynamic layout and scaling',
      ],
      status: 'Status pending confirmation',
      repoUrl: null,
    },
    {
      id: 'tasklet',
      name: 'Tasklet',
      subtitle: 'Lightweight Windows calendar widget',
      description:
        'A lightweight Windows calendar widget driven by a public iCal feed.',
      focus: [
        'Windows desktop development',
        'Calendar integration',
        'Lightweight application design',
      ],
      status: 'Status pending confirmation',
      repoUrl: null,
    },
    {
      id: 'yonderx',
      name: 'YonderX',
      subtitle: 'Personal local-agent concept',
      description:
        'A personal local-agent concept focused on controlled access to connected services.',
      focus: [
        'Personal agent architecture',
        'Security-conscious integration',
        'Controlled access to external services',
      ],
      status: 'Concept',
      repoUrl: null,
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
