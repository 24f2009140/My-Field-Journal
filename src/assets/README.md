# Author Portrait Asset

Place your real portrait photograph in this directory as:

```text
src/assets/author-portrait.jpg
```

Recommended specifications:
- Format: `.jpg`, `.webp`, or `.png`
- Aspect ratio: ~`4:3` or `4:5` (portrait framing)
- Resolution: minimum `800px` wide
- File size: keep under `300 KB` for fast GitHub Pages loading

Then open `src/config/siteConfig.js`, import the image, and set `author.portrait.url`:

```js
import authorPortrait from '../assets/author-portrait.jpg';

// inside siteConfig.author.portrait:
portrait: {
  url: authorPortrait,
  alt: 'Portrait of Anirudh Vadrevu',
  caption: 'FIG. 01 — Anirudh Vadrevu',
  placeholderNote: 'src/assets/author-portrait.jpg',
},
```
