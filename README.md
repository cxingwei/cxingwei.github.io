# cxingwei.github.io

Personal portfolio, live at https://cxingwei.github.io. React + Tailwind on Vite, Nord theme, animated pixel-art scene.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
```

## Edit content

All text, links and images live in [`src/content.ts`](src/content.ts). Images go in `src/assets/logos/` or `src/assets/photos/`. The hobbies page appears once `hobbies` has entries.

## Deploy

Pushing to `main` deploys via [GitHub Actions](.github/workflows/deploy.yml) to GitHub Pages.
