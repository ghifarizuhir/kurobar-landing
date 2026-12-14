# kurobar-landing

Static marketing site for [KuroBar](https://github.com/ghifarizuhir/kurobar-core), built with Vite 6 + Svelte 5.

The live notch demos render the overlay components from this repo's own copy at `src/kurobar-ui/`, forked from `kurobar-ui` v0.1.0.

## Develop

```bash
npm install
npm run dev
npm run check
npm test
```

## Build

```bash
VITE_SITE_URL=https://ghifarizuhir.github.io/kurobar-landing npm run build
```

Output is `dist/`. Production builds must set `VITE_SITE_URL` so canonical and Open Graph URLs are absolute.

## Upstream UI updates

`src/kurobar-ui/` is a fork, not a dependency. To take an upstream change:

```bash
# see what upstream changed between two tags (it does not compare against the copy)
git -C ../kurobar-ui diff <old-tag> <new-tag> -- src
npm run check && npm test && VITE_SITE_URL=https://ghifarizuhir.github.io/kurobar-landing npm run build
```

Record what was taken in `src/kurobar-ui/README.md`, then compare screenshots of
`dist/` before and after — the copy exists so a release cannot move this page by
accident. `src/kurobar-ui/README.md` has the command that re-audits the copy
against a tag.

## Deploy

`.github/workflows/deploy.yml` publishes `dist/` to GitHub Pages on every push to `main`.

`kurobar.app` is not owned by this project; it serves an unrelated site on nginx. Do not use it in canonical or Open Graph URLs.
