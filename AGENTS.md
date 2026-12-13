# AGENTS.md

Static portfolio site: React 19, Tailwind v4 (`@tailwindcss/vite`), Vite, TypeScript 7. Deployed to GitHub Pages as a user site (`cxingwei.github.io`, base `/`).

## Commands

- `npm run dev`: dev server on :5173.
- `npm run build`: `tsc` then `vite build`. Run it before finishing any change; there are no tests.

## Layout

- `src/content.ts`: the only place for copy, links, stacks and image imports. Pages render from it; don't hardcode content in components.
- `src/pages/`: one component per page; `pages/index.ts` sets nav order (first = landing) and hides `hobbies` while empty.
- `src/components/scene.ts`: pixel scene as data. Static layers are painted once at module load; `frame(t)` returns moving pixels. `City.tsx` draws it to a 128×48 canvas scaled with `image-rendering: pixelated`.
- `src/index.css`: Nord colour tokens (`@theme`). Use these tokens, not raw hex, in components.
- `src/assets/logos/`: official logos with dark text recoloured to `#eceff4` for the dark background.

## Decisions to keep

- Hash routing (`#experience`): Pages has no server-side rewrites, so path routes 404 on reload.
- The scene animates even under `prefers-reduced-motion`, by the owner's choice. Don't add a pause button or reduced-motion check.
- `--color-comment` is lighter than Nord's stock grey to pass WCAG AA; keep text contrast at 4.5:1 or above.
- All external links open in a new tab (`target="_blank" rel="noreferrer"`).
- macOS is case-insensitive: don't create files differing only in case (e.g. `city.ts` vs `City.tsx`).
