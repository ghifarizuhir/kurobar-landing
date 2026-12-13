<script lang="ts">
  import NotchShell from '../../../app/src/components/NotchShell.svelte';
  import IdlePill from '../../../app/src/components/IdlePill.svelte';
  import MediaCompact from '../../../app/src/components/MediaCompact.svelte';
  import VolumePeek from '../../../app/src/components/VolumePeek.svelte';
  import QuickPeek from '../../../app/src/components/QuickPeek.svelte';
  import TaskBanner from '../../../app/src/components/TaskBanner.svelte';
  import VoiceStage from '../../../app/src/components/VoiceStage.svelte';
  import BentoShell from './bento/BentoShell.svelte';
  import BentoNotes from './bento/BentoNotes.svelte';
  import BentoMedia from './bento/BentoMedia.svelte';
  import BentoQuota from './bento/BentoQuota.svelte';
  import type { BotState } from '../../../app/src/components/VectorBot.svelte';
  import type { IconName } from '../../../app/src/components/Icon.svelte';
  import type { NotchState } from '../../../app/src/core/types';

  interface PeekData {
    icon: IconName;
    label: string;
    value: string;
    accentColor?: string;
  }

  export type ShellPanel = 'voice' | 'notes' | 'media' | 'quota';

  interface Props {
    state: NotchState;
    clock?: string;
    idleReminder?: string | null;
    peek?: PeekData;
    /** Expanded content: the voice stage or one of the real app panels. */
    panel?: ShellPanel;
    live?: boolean;
    voiceState?: BotState;
    voiceCopy?: string;
  }

  let {
    state,
    clock = '18:59',
    idleReminder = null,
    peek = { icon: 'battery-bolt', label: 'Battery Charging', value: '84%', accentColor: 'var(--status-green)' },
    panel = 'voice',
    live = false,
    voiceState,
    voiceCopy
  }: Props = $props();

  const art =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b4a7a"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs><rect width="80" height="80" fill="url(#g)"/><circle cx="40" cy="40" r="14" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="3"/></svg>'
    );

  const noop = () => {};
</script>

<div class="notch-live">
  <NotchShell notchState={state} onStateChange={noop}>
    {#if state === 'idle'}
      <IdlePill {clock} reminder={idleReminder} />
    {:else if state === 'media'}
      <MediaCompact playing={true} artUrl={art} />
    {:else if state === 'volume'}
      <VolumePeek percent={64} muted={false} />
    {:else if state === 'peek'}
      <QuickPeek
        icon={peek.icon}
        label={peek.label}
        value={peek.value}
        accentColor={peek.accentColor}
      />
    {:else if state === 'task'}
      <TaskBanner
        title="Dentist appointment"
        subtitle="Reminder · 19:21"
        onPrimary={noop}
        onSecondary={noop}
      />
    {:else if state === 'expanded'}
      <BentoShell
        activeTool={panel === 'notes'
          ? 'notes'
          : panel === 'media'
            ? 'media'
            : panel === 'quota'
              ? 'ai'
              : 'home'}
      >
        {#if panel === 'notes'}
          <BentoNotes active={live} />
        {:else if panel === 'media'}
          <BentoMedia active={live} />
        {:else if panel === 'quota'}
          <BentoQuota active={live} />
        {:else}
          <VoiceStage active={false} demoState={voiceState} demoCopy={voiceCopy} />
        {/if}
      </BentoShell>
    {/if}
  </NotchShell>
</div>

<style>
  .notch-live {
    /* App tokens: the notch components are styled by app/src/styles/tokens.css. */
    --notch-fill: #000000;
    --panel-bg: #1e1e20;
    --sidebar-bg: #171719;
    --surface-card: rgba(255, 255, 255, 0.08);
    --surface-card-strong: rgba(255, 255, 255, 0.12);
    --surface-hover: rgba(255, 255, 255, 0.06);
    --surface-selected: rgba(255, 255, 255, 0.15);
    --surface-pill: rgba(255, 255, 255, 0.18);
    --hairline: rgba(255, 255, 255, 0.1);
    --border-input-rest: rgba(255, 255, 255, 0.2);
    --slider-track: rgba(255, 255, 255, 0.22);
    --ink-primary: #ffffff;
    --ink-dim: rgba(255, 255, 255, 0.65);
    --ink-faint: rgba(255, 255, 255, 0.4);
    --accent: #0a84ff;
    --on-accent: #ffffff;
    --status-green: #30d158;
    --status-amber: #ff9f0a;
    --status-red: #ff453a;
    --art-fallback: #262628;
    --ring-track: #303030;
    --ring-ample: #00ff88;
    --ring-watch: #f2ff00;
    --ring-critical: #ff3f00;
    --bot-bezel: #8b9d9f;
    --bot-depth: #4b585a;
    --bot-visor: #181a1d;
    --bot-thinking: #bf5af2;
    --bot-thinking-eye: #e9d5ff;
    --bot-listening-eye: #6ee7ff;
    --font-sans: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    --font-mono: 'IBM Plex Mono', 'Cascadia Mono', Consolas, monospace;
    --r-slider: 2px;
    --r-mini: 3px;
    --r-compact-art: 5px;
    --r-input: 12px;
    --r-big-art: 12px;
    --r-pill: 13px;
    --r-row: 14px;
    --r-idle: 15px;
    --r-media: 16px;
    --r-volume: 17px;
    --r-peek: 19px;
    --r-icon-btn: 22px;
    --r-task: 26px;
    --r-expanded: 32px;

    display: flex;
    justify-content: center;
    width: 100%;
  }

  .notch-live :global(.notch-anchor) {
    cursor: default;
    pointer-events: none;
  }
</style>
