# Vendor kurobar-ui Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Landing stops importing the `kurobar-ui` tarball and renders from its own byte-identical copy of the notch components, with visual output proven unchanged.

**Architecture:** Copy the 19 used components, 4 core modules, 26 icons, and `tokens.css` from the installed v0.1.0 package into `src/kurobar-ui/`, preserving the package's internal directory layout so no vendored file needs an internal import edit. Repoint the 10 landing import sites at a small hand-written barrel, then drop the dependency.

**Tech Stack:** Svelte 5 runes, Vite 6, TypeScript, `svelte/server` SSR tests, Chrome DevTools Protocol + Pillow for visual verification.

**Spec:** `docs/superpowers/specs/2026-12-14-vendor-kurobar-ui-design.md`

## Global Constraints

- Vendor exactly what is installed (`node_modules/kurobar-ui`, v0.1.0). Do not upgrade; v0.4.0 is a separate change.
- `src/kurobar-ui/{components,core,assets}` and `tokens.css` must stay byte-identical to the package. Only `index.ts` and `README.md` are hand-written.
- Never edit `../kurobar-ui` or `../kurobar-core`.
- `npm run check` must report 0 errors and 0 warnings after every task.
- `npm test` must be green after every task.
- Production build: `VITE_SITE_URL=https://ghifarizuhir.github.io/kurobar-landing npm run build`.
- Do not commit. The repository's agent rules forbid it; leave the tree reviewable and list commit boundaries in the final handoff.

## Review Focus

These are the ways this change can silently break while tests stay green; each is pinned by a step in the task named.

1. Token load order in `src/main.ts`: notch tokens must load before `./styles/tokens.css`, or the landing palette overrides flip (Task 3).
2. A missing icon makes `Icon` render an empty span instead of failing; every `IconName` must map to an svg (Task 2).
3. The vendored `core/tauri.ts` imports `@tauri-apps/api/*`; both Vite and Vitest must still alias it to the stub (Task 3).
4. The directory import `../kurobar-ui` must resolve in the dev server, not only in `vite build` (Task 4).
5. Vendored files now live under `src/` and are type-checked by this repo's stricter taste; they must not introduce warnings (Task 2).

---

### Task 1: Capture the visual baseline

**Files:**
- Create: `/tmp/opencode/shots.mjs`, `/tmp/opencode/pixdiff.py` (throwaway, never committed)
- Create: `/tmp/opencode/baseline-{desktop,mobile}-{reduced,motion}/` (screenshots + `states.json`)

**Interfaces:**
- Consumes: the current build.
- Produces: four baseline directories, eight PNGs each plus `states.json`; tasks 3 and 6 diff against them.

- [ ] **Step 1: Build the current code**

```bash
VITE_SITE_URL=https://ghifarizuhir.github.io/kurobar-landing npm run build
```

Expected: `dist/` written, no errors.

- [ ] **Step 2: Serve `dist/`**

```bash
npx vite preview --port 1421 --strictPort
```

Run in the background; keep it running until step 5.

- [ ] **Step 3: Write the capture script**

`/tmp/opencode/shots.mjs`, plain Node 24 (global `fetch` and `WebSocket`, no packages). Behaviour:

- Launch `google-chrome --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --remote-debugging-port=9333 --user-data-dir=/tmp/opencode/chrome about:blank`.
- Connect to the page target from `http://127.0.0.1:9333/json`.
- `Page.enable`, then `Emulation.setDeviceMetricsOverride` for `1440x900` and `390x844`, `deviceScaleFactor: 1`.
- `Emulation.setEmulatedMedia` with `prefers-reduced-motion: reduce` for the `-reduced` set, nothing for the motion set.
- `Page.navigate` to `http://127.0.0.1:1421/`, wait for `Page.loadEventFired`, then `await document.fonts.ready`.
- Inject `*{animation:none!important;transition:none!important}` and run `document.getAnimations().forEach(a => a.pause())`.
- For each fraction in `[0.02, 0.16, 0.30, 0.44, 0.58, 0.72, 0.86, 0.97]`: scroll to `section.offsetTop + f * (section.offsetHeight - innerHeight)` where `section = document.querySelector('#features')`, wait 800 ms, then capture `Page.captureScreenshot` to `NN.png` and read `document.querySelector('.film[data-mode]')?.dataset.mode ?? document.querySelector('.static-act__stage[data-mode]')?.dataset.mode` into `states.json`.
- Run the whole loop four times, writing `<prefix>-desktop-reduced`, `<prefix>-desktop-motion`, `<prefix>-mobile-reduced`, `<prefix>-mobile-motion`.
- Close the browser.

- [ ] **Step 4: Capture both viewports and both motion modes**

```bash
node /tmp/opencode/shots.mjs http://127.0.0.1:1421/ /tmp/opencode/baseline
```

Expected: the four baseline directories, 8 PNGs each, and each `states.json` listing at least 6 distinct `data-mode` values across the stops.

- [ ] **Step 5: Write the diff script**

`/tmp/opencode/pixdiff.py`, Pillow only: take two directories of same-named PNGs, print `name differing_pixels total`, exit 1 if any pair differs. Also write a red-on-black diff PNG when they do.

- [ ] **Step 6: Verify the harness against itself**

Re-run step 4 into `/tmp/opencode/baseline2`, then diff every set:

```bash
for set in desktop-reduced desktop-motion mobile-reduced mobile-motion; do
  python3 /tmp/opencode/pixdiff.py /tmp/opencode/baseline-$set /tmp/opencode/baseline2-$set
done
```

Expected: `0` differences everywhere. If not, raise the settle wait or widen the freeze until two runs of identical code match — the harness must be deterministic before it can judge anything.

- [ ] **Step 7: Stop the preview server**

---

### Task 2: Vendor the tree

**Files:**
- Create: `src/kurobar-ui/components/*.svelte` (19 files)
- Create: `src/kurobar-ui/core/{types,spring,tauri,perf}.ts`
- Create: `src/kurobar-ui/assets/icons/*.svg` (26 files)
- Create: `src/kurobar-ui/tokens.css`
- Create: `src/kurobar-ui/index.ts`
- Create: `src/kurobar-ui/README.md`
- Test: `src/kurobar-ui/vendored.test.ts`

**Interfaces:**
- Consumes: `node_modules/kurobar-ui/src`.
- Produces: `src/kurobar-ui` exporting `AiUsagePanel, EqualizerBars, ExpandedShell, Icon, IdlePill, MediaCompact, MediaPlayerCard, NotchShell, NotesPanel, QuickPeek, TaskBanner, VectorBot, VoiceStage, VolumePeek` plus types `IconName, NotchState, BotState, BatterySnapshot, BluetoothDevice, VolumeSnapshot`.

- [ ] **Step 1: Copy the files verbatim**

From the repo root:

```bash
mkdir -p src/kurobar-ui/components src/kurobar-ui/core src/kurobar-ui/assets/icons
cp node_modules/kurobar-ui/src/components/{IdlePill,MediaCompact,EqualizerBars,Icon,NotchShell,QuickPeek,TaskBanner,VoiceStage,VectorBot,VolumePeek,MiniSlider,ExpandedShell,ExpandedHeader,StatusFooter,BatteryGlyph,NotesPanel,MediaPlayerCard,AiUsagePanel,UsageRing}.svelte src/kurobar-ui/components/
cp node_modules/kurobar-ui/src/core/{types,spring,tauri,perf}.ts src/kurobar-ui/core/
cp node_modules/kurobar-ui/src/assets/icons/*.svg src/kurobar-ui/assets/icons/
cp node_modules/kurobar-ui/src/styles/tokens.css src/kurobar-ui/tokens.css
```

Do not copy `*.test.ts` files and do not copy `src/index.ts`.

- [ ] **Step 2: Prove the copy is byte-identical**

```bash
diff -r --exclude='*.test.ts' node_modules/kurobar-ui/src/components src/kurobar-ui/components
diff -r --exclude='*.test.ts' node_modules/kurobar-ui/src/core src/kurobar-ui/core
diff -r node_modules/kurobar-ui/src/assets/icons src/kurobar-ui/assets/icons
diff node_modules/kurobar-ui/src/styles/tokens.css src/kurobar-ui/tokens.css
```

Expected: no output from any command.

- [ ] **Step 3: Write the barrel `src/kurobar-ui/index.ts`**

Export exactly these defaults from `./components/*.svelte`: `AiUsagePanel`, `EqualizerBars`, `ExpandedShell`, `Icon`, `IdlePill`, `MediaCompact`, `MediaPlayerCard`, `NotchShell`, `NotesPanel`, `QuickPeek`, `TaskBanner`, `VectorBot`, `VoiceStage`, `VolumePeek` — plus `type IconName` (Icon), `type BotState` (VectorBot), `type NotchState` (`./core/types`), `type BatterySnapshot`, `type BluetoothDevice`, `type VolumeSnapshot` (StatusFooter). Nothing else: no RemindersPanel, SettingsPanel, perf, spring, or tauri helpers.

- [ ] **Step 4: Write the failing test `src/kurobar-ui/vendored.test.ts`**

```ts
import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import { Icon, NotchShell } from './index';
import { ICON_NAMES } from './components/Icon.svelte';
```

Assertions:

- `render(Icon, { props: { name: 'play' } }).body` contains `icon-wrap` and `<svg`.
- `render(NotchShell, { props: { notchState: 'idle', onStateChange: () => {} } }).body` contains `overlay-stage` and `notch-body`.
- For every name in `ICON_NAMES`, `render(Icon, { props: { name } }).body` contains `<svg` — an unmapped name renders an empty span, which is the failure mode this pins.

If `Icon.svelte` does not already export its name list, add `export const ICON_NAMES = Object.keys(ICONS) as IconName[];` to its module script — that one line is the only edit permitted in a vendored file, and it must be recorded in the provenance README.

- [ ] **Step 5: Run the test to see it fail**

Run: `npx vitest run src/kurobar-ui/vendored.test.ts`
Expected: FAIL — `ICON_NAMES` is not exported yet.

- [ ] **Step 6: Add the one-line export if needed, then run the test again**

Run: `npx vitest run src/kurobar-ui/vendored.test.ts`
Expected: PASS.

- [ ] **Step 7: Write `src/kurobar-ui/README.md`**

Record: source `https://github.com/ghifarizuhir/kurobar-ui`, tag `v0.1.0`, copied 2026-12-14, the 19 components by name, and the rule that this is a fork: landing owns it, upstream updates are applied deliberately, and any deliberate divergence from upstream is listed here with its reason.

- [ ] **Step 8: Type-check the vendored tree**

Run: `npm run check`
Expected: `svelte-check found 0 errors and 0 warnings`. Vendored files must stay byte-identical, so if this repo's type-check dislikes one of them, do not patch the file: report the diagnostic and stop.

- [ ] **Step 9: Run the whole suite**

Run: `npm test`
Expected: all suites pass, including the new `vendored.test.ts`.

---

### Task 3: Repoint the landing at the copy

**Files:**
- Modify: `src/components/bento/BentoMedia.svelte:2`, `BentoNotes.svelte:2`, `BentoQuota.svelte:2`, `BentoShell.svelte:3-8`
- Modify: `src/components/InteractiveStates.svelte:10`, `NotchLive.svelte:1-13`, `NotchLive.svelte:108`
- Modify: `src/components/workflow/WorkflowContinue.svelte:2`, `WorkflowSpeak.svelte:2`, `WorkflowTrigger.svelte:2`
- Modify: `src/main.ts:6`

**Interfaces:**
- Consumes: the barrel from Task 2.
- Produces: zero `kurobar-ui` import specifiers left in `src/`.

- [ ] **Step 1: Rewrite the specifiers**

`src/components/bento/*.svelte` and `src/components/workflow/*.svelte` → `'../../kurobar-ui'`. `src/components/*.svelte` → `'../kurobar-ui'`. `src/main.ts` → `'./kurobar-ui/tokens.css'`. Leave the import order in `main.ts` untouched: notch tokens stay before `./styles/tokens.css`.

- [ ] **Step 2: Update the stale comment**

`src/components/NotchLive.svelte:108` says base tokens come from `kurobar-ui/tokens.css`; make it say they come from the vendored `./kurobar-ui/tokens.css`.

- [ ] **Step 3: Prove no package specifier remains**

```bash
grep -rn "from ['\"]kurobar-ui\|import ['\"]kurobar-ui" src
```

Expected: no output.

- [ ] **Step 4: Check, test, build**

```bash
npm run check && npm test
VITE_SITE_URL=https://ghifarizuhir.github.io/kurobar-landing npm run build
```

Expected: 0/0, all green, build succeeds. A failure here means the directory import or a barrel symbol is wrong — `IconName`/`BotState`/`NotchState`/`BatterySnapshot`/`BluetoothDevice`/`VolumeSnapshot` are the suspects.

- [ ] **Step 5: Re-capture and diff**

Serve `dist/` again, run `node /tmp/opencode/shots.mjs http://127.0.0.1:1421/ /tmp/opencode/after-task3`, then diff every set:

```bash
for set in desktop-reduced desktop-motion mobile-reduced mobile-motion; do
  python3 /tmp/opencode/pixdiff.py /tmp/opencode/baseline-$set /tmp/opencode/after-task3-$set
  diff /tmp/opencode/baseline-$set/states.json /tmp/opencode/after-task3-$set/states.json
done
```

Expected: 0 differing pixels in every pair, and no `states.json` differences. Any difference is a real visual change and stops the task.

---

### Task 4: Drop the dependency and the dead duplicates

**Files:**
- Modify: `package.json:12`, `vite.config.ts:4-5,20-22`
- Modify: `package-lock.json` (via `npm install`)
- Delete: `src/components/VectorBot.svelte`, `src/lib/spring.ts`

**Interfaces:**
- Consumes: Task 3's clean build.
- Produces: no `kurobar-ui` entry in `package.json` or the lockfile; one `VectorBot` in the repo.

- [ ] **Step 1: Remove the dependency**

Delete the `kurobar-ui` line from `package.json` dependencies, then:

```bash
npm install
```

Expected: `package-lock.json` loses the tarball entry; `node_modules/kurobar-ui` is pruned.

- [ ] **Step 2: Remove the Vite workaround**

Delete `optimizeDeps: { exclude: ['kurobar-ui'] }` and the comment `// The landing reuses the real shared notch components from kurobar-ui.` in `vite.config.ts`.

- [ ] **Step 3: Delete the dead fork**

```bash
grep -rn "lib/spring" src   # expect: only src/components/VectorBot.svelte
rm src/components/VectorBot.svelte src/lib/spring.ts
```

Expected: the grep shows that single hit before deletion, nothing after.

- [ ] **Step 4: Prove the build no longer needs the package**

```bash
rm -rf node_modules/.vite dist
npm run check && npm test
VITE_SITE_URL=https://ghifarizuhir.github.io/kurobar-landing npm run build
```

Expected: 0/0, all green, build succeeds with no `kurobar-ui` on disk.

- [ ] **Step 5: Smoke the dev server**

```bash
npm run dev
```

Open `http://localhost:1421/`, confirm the notch story and the workflow section render. This is the only step that exercises the dev-time directory resolution and prebundling path; stop the server when done.

- [ ] **Step 6: Re-capture and diff**

Serve `dist/`, capture into `/tmp/opencode/after-task4`, then run the four-set diff loop from Task 3 Step 5 against `baseline`.
Expected: 0 differing pixels and no `states.json` differences.

---

### Task 5: Derive `PILL_GEOMETRY` from the vendored geometry

**Files:**
- Modify: `src/lib/pill.ts:8-16`
- Test: `src/lib/pill.test.ts`

**Interfaces:**
- Consumes: `NOTCH_GEOMETRY`, `type NotchState` from `../kurobar-ui/core/types`.
- Produces: unchanged public surface — `NotchMode`, `IdleVariant`, `PeekVariant`, `PillGeometry`, `PILL_GEOMETRY`.

- [ ] **Step 1: Add the drift test**

In `src/lib/pill.test.ts`, add:

```ts
it('covers exactly the app states', () => {
  expect(Object.keys(PILL_GEOMETRY).sort()).toEqual([
    'expanded', 'idle', 'media', 'mini', 'peek', 'task', 'volume'
  ]);
});

it('uses a 6px top gap everywhere but the mini pill', () => {
  for (const [mode, geometry] of Object.entries(PILL_GEOMETRY)) {
    expect(geometry.gap).toBe(mode === 'mini' ? 0 : 6);
  }
});
```

- [ ] **Step 2: Run it against the current hand-written table**

Run: `npx vitest run src/lib/pill.test.ts`
Expected: PASS — these pin behaviour that must survive the refactor.

- [ ] **Step 3: Replace the hand-written table**

`PILL_GEOMETRY` becomes `Object.fromEntries` over `NOTCH_GEOMETRY`, mapping each entry to `{ width, height, radius, gap: mode === 'mini' ? 0 : 6 }`, cast to `Record<NotchMode, PillGeometry>`; `export type NotchMode = NotchState`. Keep `PillGeometry`, `IdleVariant`, `PeekVariant` as they are.

- [ ] **Step 4: Run the geometry tests**

Run: `npx vitest run src/lib/pill.test.ts`
Expected: PASS, including the original exact-value assertions.

- [ ] **Step 5: Check the whole tree**

Run: `npm run check && npm test`
Expected: 0/0, all green.

---

### Task 6: Rewrite the rules, then prove it end to end

**Files:**
- Modify: `AGENTS.md:3,22,24,29`, `README.md`, `.claude/agents/landing.md:24-25,43`
- Create: none

**Interfaces:**
- Consumes: everything above.
- Produces: documentation that matches the new reality.

- [ ] **Step 1: Rewrite `AGENTS.md`**

- Line 3: the overlay components are now vendored at `src/kurobar-ui/`, not consumed from a package.
- "Where things live": add `src/kurobar-ui/` — a fork of `kurobar-ui` v0.1.0, verbatim except `index.ts` and `README.md`.
- `src/lib/pill.ts`: it now derives from `src/kurobar-ui/core/types.ts`, so the "keep in sync by hand" note goes.
- Boundaries: replace "Do not edit shared components here. Change `kurobar-ui`…" with: these files are landing's own; edit them here; upstream changes are applied deliberately and recorded in `src/kurobar-ui/README.md`.

- [ ] **Step 2: Rewrite `README.md`**

Drop the install-from-tarball instructions and the "When `kurobar-ui` changes" section; replace them with where the vendored copy lives and how a deliberate upstream update is applied (diff the tag against `src/kurobar-ui`, record it in the provenance README, re-run the visual check).

- [ ] **Step 3: Rewrite `.claude/agents/landing.md`**

Remove "Shared overlay components come from `kurobar-ui`. Do not copy them here" and the `NOTCH_GEOMETRY` mirror note; state that the copy is the source of truth for this repo and that the visual verification is the gate for any change to it.

- [ ] **Step 4: Full verification**

```bash
npm run check && npm test
VITE_SITE_URL=https://ghifarizuhir.github.io/kurobar-landing npm run build
```

Expected: 0 errors, 0 warnings; all suites pass; build succeeds.

- [ ] **Step 5: Final visual proof**

Serve `dist/`, capture into `/tmp/opencode/final`, then run the four-set diff loop from Task 3 Step 5 against `baseline`.

Expected: 0 differing pixels in every pair at both viewports, in both motion modes, and no `states.json` differences.

- [ ] **Step 6: Report**

List for the user: files created, files deleted, the `diff -r` result, the pixel-diff result, and the suggested commit boundaries (vendor, repoint, drop dependency, derive geometry, docs).
