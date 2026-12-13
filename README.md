# kurobar-landing

Static marketing site for [KuroBar](https://github.com/ghifarizuhir/kurobar-core), built with Vite 6 + Svelte 5.

The live notch demos import the real overlay components from `kurobar-ui`, pinned to a release tag.

## Develop

```bash
npm install
npm run dev
npm run check
npm test
```

## Build

```bash
VITE_SITE_URL=https://kurobar.app npm run build
```

Output is `dist/`. Production builds must set `VITE_SITE_URL` so canonical and Open Graph URLs are absolute.

## Shared UI updates

When `kurobar-ui` changes:

```bash
npm install https://github.com/ghifarizuhir/kurobar-ui/archive/refs/tags/<new-tag>.tar.gz
npm run check && npm test && npm run build
```

## Deploy

`.github/workflows/deploy.yml` publishes `dist/` to GitHub Pages on every push to `main`.

`kurobar.app` still points at the nginx host during the migration; DNS/custom-domain cutover is manual.
