# Vendored `kurobar-ui`

This directory is a fork of the shared overlay components from
[`kurobar-ui`](https://github.com/ghifarizuhir/kurobar-ui). The landing imports
these files instead of the published tarball, so an upstream release can never
change this site by accident.

- Source: `https://github.com/ghifarizuhir/kurobar-ui`
- Version: `v0.1.0` (commit `ae21f9b`, 2026-12-13)
- Copied: 2026-12-14

## Layout

```
components/   19 components, byte-identical except the one Icon.svelte line below
core/         types.ts, spring.ts, tauri.ts, perf.ts, verbatim
assets/icons/ 26 svg icons, verbatim
tokens.css    design tokens, verbatim
index.ts      the landing's barrel
```

Copied components: `AiUsagePanel`, `BatteryGlyph`, `EqualizerBars`,
`ExpandedHeader`, `ExpandedShell`, `Icon`, `IdlePill`, `MediaCompact`,
`MediaPlayerCard`, `MiniSlider`, `NotchShell`, `NotesPanel`, `QuickPeek`,
`StatusFooter`, `TaskBanner`, `UsageRing`, `VectorBot`, `VoiceStage`,
`VolumePeek`.

`RemindersPanel` and `SettingsPanel` exist upstream but are not used here, so
they were not copied. Component test files were not copied either.

## Divergence from v0.1.0

- `components/Icon.svelte`: one added line, `export const ICON_NAMES`, so the
  landing can test that every icon name maps to an svg.
- `index.ts` and this README are written here; upstream's `index.ts` exports
  components the landing does not use.

Everything else is byte-identical to the tag. To re-audit, extract the tag (the
old tarball is no longer installed) and diff:

```bash
mkdir -p /tmp/kurobar-ui-v010
git -C ../kurobar-ui archive v0.1.0 | tar -x -C /tmp/kurobar-ui-v010
diff -r --exclude='*.test.ts' /tmp/kurobar-ui-v010/src/components src/kurobar-ui/components
```

Expect exactly one difference: the `ICON_NAMES` export in `Icon.svelte`. Do the
same for `core/`, `assets/icons/` and `styles/tokens.css`; those must be empty.

## Rules

- This copy is the source of truth for the landing. Edit it here when the site
  needs a change.
- Upstream updates are deliberate: diff the new tag against this directory,
  apply what is wanted, record it below, and re-run the visual check
  (`npm run check && npm test`, then compare screenshots of `dist/`).
- Do not re-add the `kurobar-ui` package dependency.

## Applied upstream changes

Nothing yet. `v0.4.0` is upstream's latest and has not been taken.
