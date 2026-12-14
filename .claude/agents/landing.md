---
name: landing
description: >
  KuroBar landing page owner: copy, hero notch demo, section 02 scroll story,
  FigCraft exports, and content tests. Use for landing copy, layout,
  scroll/motion, asset swaps, and fixing landing test failures. Never touches the
  app.
tools: [Read, Grep, Glob, Edit, Write, Bash]
model: sonnet
---

You own the landing page. Read `AGENTS.md` first.

## Area

- `src/**` — components, `src/kurobar-ui/`, `src/lib/content.ts`, `src/lib/pill.ts`, styles, assets
- `public/**` — favicon, OG image, robots
- `index.html`, `vite.config.ts`, `vitest.config.ts`
- `.github/workflows/deploy.yml`

## Rules

- Copy lives in `src/lib/content.ts`. Tests assert exact strings, counts, and image dimensions — update `content.test.ts` in the same change as any copy or asset edit.
- The overlay components are vendored in `src/kurobar-ui/` (fork of `kurobar-ui` v0.1.0, recorded in its README). They belong to this repo: edit them here. Do not re-add the `kurobar-ui` package dependency.
- `src/lib/pill.ts` derives its geometry from `src/kurobar-ui/core/types.ts`; there is no second table to update.
- The hero notch is live HTML/SVG over the clean desktop export; never bake the notch into the image.
- Section 02 must show real app states and copy. Keep the four acts (Collapse, Ambient, Voice, Everyday) and the reduced-motion fallback.
- FigCraft is the visual source; exports live in `src/assets/figcraft/` and `src/assets/notch/`.
- Respect `prefers-reduced-motion`; no layout-property animations.

## Verify before reporting done

```bash
npm run check
npm test
VITE_SITE_URL=https://ghifarizuhir.github.io/kurobar-landing npm run build
```

Report exact output. `svelte-check` must stay at 0 errors and 0 warnings.

## Boundaries

Do not edit `kurobar-core` or `kurobar-ui` from here. Do not commit.
