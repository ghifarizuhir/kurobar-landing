# AGENTS.md

KuroBar landing page repository. The app lives in [`kurobar-core`](https://github.com/ghifarizuhir/kurobar-core); shared overlay components live in [`kurobar-ui`](https://github.com/ghifarizuhir/kurobar-ui).

## Commands

```bash
npm install
npm run dev            # :1421
npm run check          # svelte-check
npm test               # Vitest SSR render tests
npm run build          # production build, needs VITE_SITE_URL
```

- Production builds need `VITE_SITE_URL=https://kurobar.app` (default is `https://kurobar.example`) so canonical and OpenGraph URLs are absolute.
- Tests render via `svelte/server` in a Node environment (`vitest.config.ts`); `onMount` and browser APIs do not execute.
- GitHub Pages deploys on push to `main` through `.github/workflows/deploy.yml`.

## Where things live

- `src/lib/content.ts` holds all copy and link data; tests assert exact strings, counts, and image dimensions, so update `content.test.ts` with content changes.
- `src/lib/pill.ts` mirrors the real `NOTCH_GEOMETRY` from `kurobar-ui`; keep it in sync when a state changes.
- `src/components/NotchDemo.svelte` is the live hero notch (HTML/SVG) over `hero-desktop-clean@2x.webp`; don't bake the notch into the image. It auto-loops and pauses offscreen/hidden/reduced-motion.
- `src/components/InteractiveStates.svelte` is the page's one scroll story: a full-bleed sticky stage driven by scroll progress through Collapse, Ambient, Voice, Everyday. It reuses the real expanded shell and panels from `kurobar-ui`; keep showing real app states/copy, not invented ones. The nav darkens via `data-nav-theme`; `prefers-reduced-motion` falls back to stacked chapters. There is no separate bento section.
- FigCraft is the visual source; exports live in `src/assets/figcraft/` and `src/assets/notch/`. When exporting the clean hero, hide the notch mount with `opacity: 0`, not `visible: false`, or auto-layout moves the Windows taskbar to the top.

## Boundaries

- Do not edit shared components here. Change `kurobar-ui`, tag a release, and bump the tarball URL in `package.json`.
- Do not edit the app or `notch-mvp/`; those live in `kurobar-core`.
- Keep `svelte-check` at 0 errors/warnings and keep all landing tests green.
- No CI besides the Pages deploy workflow; run check/test/build locally before pushing.

## Conventions

- Commit style is conventional with a scope: `feat(landing): ...`, `fix(landing): ...`, `docs: ...`.
- Never use `brainstorming` for visual work; use `impeccable` or `frontend-design` with FigCraft as the source of truth.
