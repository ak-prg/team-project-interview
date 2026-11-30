# Team Project and Interview

An online store for new and used car parts, built by a team of two developers ([ak-prg](https://github.com/ak-prg) and [rockabil](https://github.com/rockabil)).

**Features:**

- Product catalog with categories, search, filters, sorting and pagination
- Product page with photos
- Cart with quantity changes, delivery cost and promo-code discount
- Cart saved between visits
  **Tech stack:** React 19, TypeScript, Redux Toolkit, React Router, Vite, Vitest.

## Getting started

Requires **Node.js 22.22 or newer**.

```bash
git clone https://github.com/ak-prg/team-project-interview.git
cd team-project-interview
npm ci
npm run dev
```

The app opens at http://localhost:5173/.

## Scripts

| Command          | What it does                      |
| ---------------- | --------------------------------- |
| `npm run dev`    | Start the dev server              |
| `npm run build`  | Type-check and build into `dist/` |
| `npm test`       | Run unit tests                    |
| `npm run lint`   | Check code with ESLint            |
| `npm run format` | Check formatting with Prettier    |
| `npm run deploy` | Build and publish to GitHub Pages |
