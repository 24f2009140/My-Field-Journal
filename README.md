# The Things I Have Yet to Figure Out — Volume 01

An interactive personal portfolio presented as a seven-page digital field journal and literary publication by **Anirudh Vadrevu**.

Built with vanilla ES modules, [Vite](https://vite.dev/), and [StPageFlip](https://github.com/Nodlik/StPageFlip) for realistic physical page turning across desktop two-page spreads and mobile single-page reading.

---

## Publication Structure (7 Pages)

| Page | Chapter | Description |
| :--- | :--- | :--- |
| `01` | **Cover** | Hard-cover editorial leaf with title, volume metadata, and geometric plate |
| `02` | **Index** | Clickable table of contents with animated page-turn navigation |
| `03` | **The Author** | Portrait frame placeholder, biography, and academic background |
| `04` | **The Workshop** | Confirmed technical inventory and stack schematic (no fake proficiency scores) |
| `05` | **Selected Works** | Editorial case-study layouts for O.R.B.I.T., Scriblr, Tasklet, and YonderX |
| `06` | **Unfinished Chapters** | Ongoing inquiries: Post-Quantum Cryptography, QRNG, and Machine Learning |
| `07` | **Colophon** | Closing note, verified external links, and publication record |

---

## Local Development

```bash
npm install
npm run dev
```

Build the static site for production:

```bash
npm run build
npm run preview
```

---

## Configuration

All editable publication content lives in a single file:

```text
src/config/siteConfig.js
```

### 1. Adding Your Author Portrait

No fake photograph is included. Page 03 renders a clearly marked archival placeholder until you supply a real image.

1. Place your photograph at `src/assets/author-portrait.jpg` (`.webp` or `.png` also work; ~4:3 or 4:5 portrait framing recommended).
2. Open `src/config/siteConfig.js` and import it:

```js
import authorPortrait from '../assets/author-portrait.jpg';
```

3. Set `author.portrait.url` to `authorPortrait`:

```js
portrait: {
  url: authorPortrait,
  alt: 'Portrait of Anirudh Vadrevu',
  caption: 'FIG. 01 — Anirudh Vadrevu',
  placeholderNote: 'src/assets/author-portrait.jpg',
},
```

### 2. Adding Project Repository URLs

Each entry in `siteConfig.projects` includes `repoUrl: null` as an explicit placeholder so no unverified URLs are fabricated. Once a repository URL is confirmed, replace `null` with the URL string:

```js
repoUrl: 'https://github.com/24f2009140/<repo-name>',
```

The page will automatically render a clickable `Repository ↗` link in place of the placeholder label. You can also set `status` (e.g., `'In progress'`) once verified.

### 3. Updating Publication Content

Edit the corresponding fields in `src/config/siteConfig.js` (`publication`, `author`, `workshop`, `projects`, `research`, `links`). Structural layouts and typography are organized under:

- `src/pages/renderPages.js` — HTML templates for Pages 01–07
- `src/pages/illustrations.js` — Minimal fine-ink SVG plates and schematics
- `src/styles/tokens.css` — Color palette, typography, and motion tokens
- `src/styles/book.css` — Desk background, paper grain, spine shadows, toolbar, and bookmark drawer
- `src/styles/pages.css` — Individual art direction for each page

---

## GitHub Pages Deployment

The Vite configuration uses `base: './'`, so the built site works identically whether hosted at:

- `https://24f2009140.github.io/My-Field-Journal/` (project Pages)
- `https://24f2009140.github.io/` (user Pages)

A GitHub Actions workflow is included at `.github/workflows/deploy.yml`:

1. Push the repository to GitHub (`main` branch).
2. Open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` automatically builds `dist/` and deploys to GitHub Pages.

---

## GitHub Profile README Integration

GitHub does not allow embedding interactive apps via `<iframe>` in profile READMEs. A complementary academic-report profile README template is provided at:

- `docs/profile-readme-template.md`
- `public/cover-preview.svg` (static editorial cover artwork)

Copy the template into your `24f2009140/24f2009140` profile repository `README.md` to present the journal's cover and direct link.

---

## Reading Controls

- **Desktop**: Click page corners, drag pages, use `←` / `→` arrows, click `Prev` / `Next`, or open the persistent **Index** bookmark (`I`).
- **Mobile**: Swipe left/right in single-page mode, tap navigation buttons, or open the **Index** drawer.
- **Shortcuts**: `ArrowLeft` / `ArrowRight`, `PageUp` / `PageDown`, `Home` / `End`, `I` (Index), `Esc` (close Index).
- **Accessibility**: Semantic landmarks, keyboard focus states, screen-reader page announcements, and `prefers-reduced-motion` support.
