# Dell Theerapat · Frontend Developer

A bilingual Next.js portfolio with Home, About, Projects and Resume pages. The interface uses PT Mono for Latin text and IBM Plex Sans Thai for Thai. Both fonts are served locally. The dark purple palette and typography draw inspiration from [Soumyajit’s portfolio](https://github.com/soumyajit4419/Portfolio).

## Development

Use Node.js 20 and npm. Run `npm ci`, then `npm run dev`. Open [the local portfolio](http://localhost:3000/delltheerapat-dev/).

## Content

- Edit project entries and translations in `lib/i18n.ts`.
- Project screenshots and the downloadable resume are in `public/`.
- `components/PortfolioShell.tsx` contains the shared navigation, language switch, theme control and footer.

## Deployment

Run `npm run build` to generate `out/`. The GitHub Pages workflow publishes that directory on pushes to `main`. The project base path and trailing-slash routes are configured in `next.config.js`.
