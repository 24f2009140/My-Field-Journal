/**
 * Restrained fine-ink SVG plates and technical diagrams.
 * Drawn in near-black ink with sparse dark-rust accents.
 */

export const coverPlateSvg = `
<svg class="cover-plate" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="92" cy="90" r="72" stroke="#1b1916" stroke-width="0.7" stroke-opacity="0.55"/>
  <circle cx="92" cy="90" r="54" stroke="#1b1916" stroke-width="0.55" stroke-dasharray="2 4" stroke-opacity="0.5"/>
  <ellipse cx="92" cy="90" rx="72" ry="26" transform="rotate(-24 92 90)" stroke="#1b1916" stroke-width="0.7" stroke-opacity="0.62"/>
  <ellipse cx="92" cy="90" rx="72" ry="18" transform="rotate(38 92 90)" stroke="#8c2f23" stroke-width="0.75" stroke-opacity="0.72"/>
  <line x1="92" y1="8" x2="92" y2="172" stroke="#1b1916" stroke-width="0.55" stroke-opacity="0.38"/>
  <line x1="10" y1="90" x2="174" y2="90" stroke="#1b1916" stroke-width="0.55" stroke-opacity="0.38"/>
  <circle cx="92" cy="90" r="3" fill="#8c2f23"/>
  <circle cx="141" cy="54" r="2.2" fill="#1b1916"/>
  <circle cx="48" cy="126" r="1.8" stroke="#8c2f23" stroke-width="0.9"/>
  <text x="96" y="16" font-family="IBM Plex Mono, monospace" font-size="6.5" fill="#6f6659" letter-spacing="1.2">N</text>
  <text x="160" y="86" font-family="IBM Plex Mono, monospace" font-size="6" fill="#6f6659">01</text>
</svg>
`;

export const portraitPlaceholderSvg = `
<svg class="portrait-placeholder__svg" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="40" cy="40" r="36" stroke="#1b1916" stroke-width="0.8" stroke-dasharray="3 4"/>
  <circle cx="40" cy="30" r="11" stroke="#1b1916" stroke-width="1"/>
  <path d="M18 63c3-13 12-19 22-19s19 6 22 19" stroke="#1b1916" stroke-width="1"/>
  <line x1="40" y1="4" x2="40" y2="11" stroke="#8c2f23" stroke-width="1"/>
  <line x1="40" y1="69" x2="40" y2="76" stroke="#8c2f23" stroke-width="1"/>
</svg>
`;

export const workshopDiagramSvg = `
<svg viewBox="0 0 420 84" width="100%" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Layered technical stack schematic">
  <!-- Boxes -->
  <rect x="3" y="14" width="90" height="44" stroke="#1b1916" stroke-width="0.9"/>
  <rect x="110" y="14" width="92" height="44" stroke="#1b1916" stroke-width="0.9"/>
  <rect x="219" y="14" width="106" height="44" stroke="#1b1916" stroke-width="0.9"/>
  <rect x="342" y="14" width="75" height="44" stroke="#8c2f23" stroke-width="0.9"/>

  <!-- Connectors -->
  <line x1="93" y1="36" x2="110" y2="36" stroke="#1b1916" stroke-width="0.8"/>
  <polygon points="107,33 110,36 107,39" fill="#1b1916"/>
  <line x1="202" y1="36" x2="219" y2="36" stroke="#1b1916" stroke-width="0.8"/>
  <polygon points="216,33 219,36 216,39" fill="#1b1916"/>
  <line x1="325" y1="36" x2="342" y2="36" stroke="#8c2f23" stroke-width="0.8" stroke-dasharray="2 2"/>

  <!-- Labels -->
  <text x="48" y="31" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="6.8" fill="#8c2f23" letter-spacing="1">INTERFACE</text>
  <text x="48" y="45" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="8.2" fill="#1b1916">HTML · CSS · Vue</text>

  <text x="156" y="31" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="6.8" fill="#8c2f23" letter-spacing="1">LOGIC</text>
  <text x="156" y="45" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="8.2" fill="#1b1916">Python · C · Flask</text>

  <text x="272" y="31" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="6.8" fill="#8c2f23" letter-spacing="1">DATA</text>
  <text x="272" y="45" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="8.2" fill="#1b1916">SQLAlchemy · SQLite</text>

  <text x="379.5" y="31" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="6.8" fill="#8c2f23" letter-spacing="1">TOOLS</text>
  <text x="379.5" y="45" text-anchor="middle" font-family="Newsreader, Georgia, serif" font-size="8.2" fill="#1b1916">Git · Bash</text>

  <!-- Baseline -->
  <line x1="3" y1="71" x2="417" y2="71" stroke="#1b1916" stroke-width="0.45" stroke-opacity="0.3"/>
  <circle cx="48" cy="71" r="2" fill="#1b1916"/>
  <circle cx="156" cy="71" r="2" fill="#1b1916"/>
  <circle cx="272" cy="71" r="2" fill="#1b1916"/>
  <circle cx="379.5" cy="71" r="2" fill="#8c2f23"/>
</svg>
`;

export const orbitEmblemSvg = `
<svg viewBox="0 0 64 64" width="60" height="60" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <circle cx="32" cy="32" r="24" stroke="#1b1916" stroke-width="0.7" stroke-opacity="0.5"/>
  <ellipse cx="32" cy="32" rx="28" ry="11" transform="rotate(-28 32 32)" stroke="#8c2f23" stroke-width="0.85"/>
  <circle cx="32" cy="32" r="4" fill="#1b1916"/>
  <circle cx="53" cy="21" r="2.2" fill="#8c2f23"/>
</svg>
`;

export const calendarMarkSvg = `
<svg viewBox="0 0 28 28" width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="3" y="5" width="22" height="19" stroke="#1b1916" stroke-width="0.9"/>
  <line x1="3" y1="10" x2="25" y2="10" stroke="#1b1916" stroke-width="0.9"/>
  <line x1="9" y1="2.5" x2="9" y2="7" stroke="#8c2f23" stroke-width="1"/>
  <line x1="19" y1="2.5" x2="19" y2="7" stroke="#8c2f23" stroke-width="1"/>
  <rect x="7" y="14" width="3" height="3" fill="#8c2f23"/>
  <rect x="12.5" y="14" width="3" height="3" fill="#1b1916" fill-opacity="0.3"/>
  <rect x="18" y="14" width="3" height="3" fill="#1b1916" fill-opacity="0.3"/>
  <rect x="7" y="19" width="3" height="2" fill="#1b1916" fill-opacity="0.3"/>
</svg>
`;

export const latticeSketchSvg = `
<svg viewBox="0 0 72 52" width="66" height="48" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g stroke="#1b1916" stroke-width="0.55" stroke-opacity="0.38">
    <line x1="8" y1="10" x2="64" y2="10"/>
    <line x1="8" y1="26" x2="64" y2="26"/>
    <line x1="8" y1="42" x2="64" y2="42"/>
    <line x1="14" y1="6" x2="14" y2="48"/>
    <line x1="36" y1="6" x2="36" y2="48"/>
    <line x1="58" y1="6" x2="58" y2="48"/>
  </g>
  <line x1="14" y1="42" x2="58" y2="10" stroke="#8c2f23" stroke-width="0.9"/>
  <circle cx="14" cy="42" r="2" fill="#1b1916"/>
  <circle cx="36" cy="26" r="2.2" fill="#8c2f23"/>
  <circle cx="58" cy="10" r="2" fill="#1b1916"/>
</svg>
`;

export const colophonSealSvg = `
<svg class="colophon-seal" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <rect x="6" y="6" width="52" height="52" stroke="#1b1916" stroke-width="0.85"/>
  <rect x="11" y="11" width="42" height="42" stroke="#8c2f23" stroke-width="0.7" stroke-opacity="0.75"/>
  <circle cx="32" cy="32" r="10" stroke="#1b1916" stroke-width="0.75"/>
  <line x1="32" y1="16" x2="32" y2="48" stroke="#8c2f23" stroke-width="0.7"/>
  <line x1="16" y1="32" x2="48" y2="32" stroke="#8c2f23" stroke-width="0.7"/>
  <circle cx="32" cy="32" r="2.4" fill="#8c2f23"/>
</svg>
`;
