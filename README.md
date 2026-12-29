# The Story of Me

Interactive digital book by Anirudh Vadrevu, built with Vite and [StPageFlip](https://github.com/Nodlik/StPageFlip).

## Book Structure

- Cover: THE STORY OF ME
- Index: Contents
- Chapter 01: The Author
- Chapter 02: The Workshop
- Chapter 03: Selected Works
- Chapter 04: Research Interests
- Chapter 05: Current Explorations
- Back Cover: Links (GitHub, LinkedIn, Kaggle)

Cover and Contents are introductory pages and are excluded from the chapter list.

## Development

```bash
npm install
npm run dev
```

Build and preview:

```bash
npm run build
npm run preview
```

## Configuration

All editable content lives in `src/config/siteConfig.js`.

### Author Portrait

Place your portrait photo at `src/assets/author-portrait.jpg`, import it in `src/config/siteConfig.js`, and set `author.portrait.url`:

```js
import authorPortrait from '../assets/author-portrait.jpg';
```

### Project Repository URLs

Set `repoUrl` on each entry in `siteConfig.projects` when a verified URL is available.

## GitHub Pages Deployment

The Vite config uses `base: './'`, so the site deploys cleanly from either `My-Field-Journal` or `24f2009140.github.io`.

1. Push to `main`.
2. In repository **Settings -> Pages**, choose **GitHub Actions** as the source.
3. `.github/workflows/deploy.yml` builds and publishes `dist/` automatically.

## Controls

- Click, drag, or swipe pages to turn. Hovering over page corners does not pull or curl pages.
- Use the floating bookmark button (`I`) to open Contents and turn directly to any chapter.
- Keyboard: `ArrowLeft`, `ArrowRight`, `PageUp`, `PageDown`, `Home`, `End`, `I`, `Esc`.
