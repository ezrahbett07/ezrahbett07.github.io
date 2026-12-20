# ezrah B.K — Portfolio

A terminal-inspired developer portfolio built with React + Tailwind CSS, optimized for speed and accessibility.

## Stack

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS (v4, custom theme)
- **Build**: Vite + TypeScript
- **Deployment**: GitHub Pages (via gh-pages or GitHub Actions)
- **Accessibility**: WCAG AA+ (contrast, reduced-motion, focus-visible)
- **SEO**: Open Graph, Twitter Cards, JSON-LD schema

## Development

```bash
npm install
npm run dev
```

The site auto-refreshes on changes.

## Build & Deploy

```bash
npm run build
npm run preview   # preview locally
```

For GitHub Pages, the `gh-pages` branch must contain the `dist/` output. Use `npm run deploy` if configured, or push `dist/` to `gh-pages`.

## Folder Structure

- `src/components/` — UI components (Hero, Nav, Projects, etc.)
- `src/data/` — Project/Skill data (no hardcoding in components)
- `src/styles/` — CSS files (index.css with custom theme)
- `public/` — Static assets (favicon, og-image, 404.html, robots.txt, sitemap.xml)

## Accessibility

- Skip-to-content link (visible on focus)
- Reduced-motion respect for spotlight animation
- Focus-visible outlines on interactive elements
- Semantic HTML (nav, main, section, footer landmarks)
- Aria labels where appropriate

## License

MIT — feel free to fork and modify.