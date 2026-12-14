# Vendor the notch components into the landing

Date: 2026-12-14
Status: awaiting approval

## Why

`kurobar-ui` is consumed as a GitHub tag tarball. Every upstream change means a
tag, a URL edit, and a reinstall. The landing should stop depending on that
package entirely and own its copy of the overlay components.

The original reason for the dependency was fidelity: an agent rewriting the
notch by hand could never match the app 1:1. That reason does not apply to
copying source files — a verbatim copy is 1:1 by construction.

## Goals

- Landing imports no `kurobar-ui` package or tarball.
- The rendered page is byte-identical in DOM, CSS, and pixels to today's build.
- The copy is auditable: `diff -r` against the source version must be empty.

## Non-goals

- No visual redesign, no simplification, no dead-code trimming of components.
- No edits to `kurobar-ui` or `kurobar-core`.
- No npm publish, submodule, or monorepo (dropped: they keep the dependency).
- No rewrite of the components (dropped: reintroduces fidelity risk).

## Anti-goals

- Shipping a page that looks different.
- Ending up with two sources of truth for the same component.
- Leaving "do not copy components here" rules in the repo after the copy exists.

## Constraints

- Tests run through `svelte/server` in a Node environment; no browser APIs.
- `@tauri-apps/api/core` and `/event` are aliased to `src/lib/tauri-stub.ts` in
  both `vite.config.ts` and `vitest.config.ts`; the vendored `core/tauri.ts`
  keeps using those imports.
- Only `kurobar-ui` v0.1.0 is installed today, so that is the version that
  reproduces the current page.

## Approach

Copy the exact closure of components the landing uses, keeping the package's
internal directory layout so **no file's internals change at all**.

```
src/kurobar-ui/
  components/    # 19 vendored .svelte files, verbatim
  core/          # types.ts, spring.ts, tauri.ts, perf.ts
  assets/icons/  # 26 svg icons, verbatim
  tokens.css     # verbatim from src/styles/tokens.css
  index.ts       # landing-authored barrel (trimmed to the vendored set)
  README.md      # provenance: repo, tag, commit, copy date, rules
```

19 components, 4 core files, 26 icons, 1 stylesheet: 3,150 lines / 73 KB,
plus a 14-symbol barrel and a provenance note.

Because the internal structure is preserved, the vendored files need **zero
import edits** — their `../core/types` and `../assets/icons/*.svg?raw` paths
resolve exactly as before. Only the landing's own import specifiers change:

- `from 'kurobar-ui'` → `from './kurobar-ui'` / `'../kurobar-ui'`
- `import 'kurobar-ui/tokens.css'` → `import './kurobar-ui/tokens.css'`

`index.ts` is the one hand-written file in the tree, because the package barrel
exports components the landing does not use. Everything else must stay
byte-identical, which `diff -r` proves.

### Why v0.1.0 and not the latest

`kurobar-ui` is now at v0.4.0, and v0.1.0 → v0.4.0 changes layout, not just
behaviour (`ExpandedHeader` +223 lines, `NotesPanel` +173, `VoiceStage` +82,
`tokens.css` +50, new font files). Copying the latest would change the page in
the same commit that proves the copy is faithful, and a failed screenshot diff
would no longer say which of the two caused it.

So: **vendor exactly v0.1.0, the version installed today**, prove zero visual
change, and treat the v0.4.0 upgrade as a separate, design-reviewed change
later. Custom fonts are not vendored because v0.1.0 has none.

### Cleanup that follows from the copy

- Delete `src/components/VectorBot.svelte` — an unused partial fork of the
  vendored component.
- Delete `src/lib/spring.ts` — only that fork imported it.
- `src/lib/pill.ts`: derive `PILL_GEOMETRY` from the vendored
  `core/types.ts` (`NOTCH_GEOMETRY` + the 6px top gap) instead of duplicating
  seven geometries by hand. `pill.test.ts` keeps asserting the concrete
  numbers, so the geometry stays pinned.
- `vite.config.ts`: drop `optimizeDeps.exclude: ['kurobar-ui']` and the comment
  about reusing the package.
- `package.json`: drop the `kurobar-ui` dependency; `npm install` to prune.

### Docs that must change with it

`AGENTS.md`, `README.md`, and `.claude/agents/landing.md` all state the
opposite rule today ("do not copy components here; change `kurobar-ui`").
They get rewritten to: these files are a fork of `kurobar-ui` v0.1.0, landing
owns them, upstream updates are manual and deliberate.

## Verification

Before and after, at viewport 1440x900 and 390x844:

1. `npm run check` — 0 errors, 0 warnings.
2. `npm test` — all suites green.
3. `VITE_SITE_URL=https://ghifarizuhir.github.io/kurobar-landing npm run build`.
4. `diff -r` of `components/`, `core/`, `assets/icons/`, and `tokens.css`
   against `node_modules/kurobar-ui/src` — empty. `index.ts` and `README.md`
   are exempt, being landing-authored.
5. Screenshots of the served `dist/` at 1440x900 and 390x844, at eight scroll
   stops through the story, captured headless over the Chrome DevTools
   Protocol from a throwaway script in `/tmp/opencode`. CSS animations paused,
   springs settled, `prefers-reduced-motion` captured as a separate set.
   Compare with a pixel diff (Pillow): **zero differing pixels** in the
   reduced-motion set, and zero outside the equalizer/bot area in the
   motion set. The current `.film[data-mode]` at each stop is recorded as JSON
   and must match too, so a state sequence change cannot hide behind an
   identical frame.

## Left to the builder

- Exact grep/rewrite mechanics for the import specifiers.
- Screenshot script shape and diff tooling.
- Wording of the rewritten docs.
