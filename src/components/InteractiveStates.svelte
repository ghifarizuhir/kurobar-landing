<script lang="ts">
  import { onMount } from 'svelte';
  import { pillConsole } from '../lib/content';
  import PillStage, {
    type IdleVariant,
    type NotchMode,
    type PeekVariant
  } from './PillStage.svelte';
  import SectionHeader from './ui/SectionHeader.svelte';
  import type { BotState } from './VectorBot.svelte';

  type TabKey = 'collapse' | 'ambient' | 'voice';

  interface Step {
    mode: NotchMode;
    hold: number;
    idleVariant?: IdleVariant;
    botState?: BotState;
  }

  const SEQUENCES: Record<TabKey, Step[]> = {
    collapse: [
      { mode: 'idle', idleVariant: 'mascot', hold: 2000 },
      { mode: 'idle', idleVariant: 'reminder', hold: 2000 },
      { mode: 'mini', hold: 1200 }
    ],
    ambient: [
      { mode: 'media', hold: 2200 },
      { mode: 'volume', hold: 2000 },
      { mode: 'peek', hold: 2000 },
      { mode: 'task', hold: 2500 }
    ],
    voice: [
      { mode: 'expanded', botState: 'idle', hold: 1800 },
      { mode: 'expanded', botState: 'listening', hold: 1800 },
      { mode: 'expanded', botState: 'thinking', hold: 1800 },
      { mode: 'expanded', botState: 'speaking', hold: 2400 },
      { mode: 'expanded', botState: 'proactive', hold: 2000 }
    ]
  };

  const PEEK_ORDER: PeekVariant[] = ['battery', 'bluetooth', 'caps', 'ai'];

  let activeTab = $state<TabKey>('collapse');
  let mode = $state<NotchMode>('idle');
  let idleVariant = $state<IdleVariant>('mascot');
  let peekVariant = $state<PeekVariant>('battery');
  let botState = $state<BotState>('idle');
  let step = $state(0);
  let peekIndex = 0;

  let tabList: HTMLElement;
  let stageEl: HTMLElement;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let inView = $state(true);
  let visible = $state(true);
  let reduced = $state(false);

  let currentSteps = $derived(SEQUENCES[activeTab]);
  let stepCount = $derived(currentSteps.length);
  let botActive = $derived(
    activeTab === 'voice' && mode === 'expanded' && inView && visible && !reduced
  );

  function clearTimer() {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function applyStep(tab: TabKey, index: number) {
    const next = SEQUENCES[tab][index];
    step = index;
    mode = next.mode;
    if (next.idleVariant) idleVariant = next.idleVariant;
    if (next.botState) botState = next.botState;
    if (next.mode === 'peek') {
      peekVariant = PEEK_ORDER[peekIndex % PEEK_ORDER.length];
      peekIndex += 1;
    }
  }

  function schedule() {
    clearTimer();
    if (reduced || !inView || !visible) return;

    const next = SEQUENCES[activeTab][step];
    timer = setTimeout(() => {
      applyStep(activeTab, (step + 1) % SEQUENCES[activeTab].length);
      schedule();
    }, next.hold);
  }

  function selectTab(tab: TabKey) {
    if (tab !== activeTab) {
      peekIndex = 0;
    }
    activeTab = tab;
    applyStep(tab, 0);
    schedule();
  }

  function handleTabKeydown(event: KeyboardEvent) {
    const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(event.key)) return;

    event.preventDefault();
    const tabs = pillConsole.tabs;
    const current = tabs.findIndex((tab) => tab.key === activeTab);
    let next = current;

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      next = (current + 1) % tabs.length;
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      next = (current - 1 + tabs.length) % tabs.length;
    } else if (event.key === 'Home') {
      next = 0;
    } else if (event.key === 'End') {
      next = tabs.length - 1;
    }

    const tab = tabs[next];
    if (!tab) return;
    selectTab(tab.key);
    const buttons = tabList.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    buttons[next]?.focus();
  }

  onMount(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    reduced = motion.matches;
    visible = !document.hidden;

    const onMotionChange = () => {
      reduced = motion.matches;
      if (reduced) {
        clearTimer();
      } else {
        schedule();
      }
    };

    const onVisibilityChange = () => {
      visible = !document.hidden;
      schedule();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        schedule();
      },
      { threshold: 0.2 }
    );

    observer.observe(stageEl);
    motion.addEventListener('change', onMotionChange);
    document.addEventListener('visibilitychange', onVisibilityChange);
    schedule();

    return () => {
      clearTimer();
      observer.disconnect();
      motion.removeEventListener('change', onMotionChange);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  });
</script>

<section class="section section--subtle states" id="features">
  <div class="container">
    <div class="states__head">
      <SectionHeader eyebrow={pillConsole.eyebrow} title={pillConsole.title} />
      <p class="states__intro">{pillConsole.intro}</p>
    </div>

    <div class="states__console">
      <div
        class="tabs"
        role="tablist"
        aria-label="Pill modes"
        aria-orientation="vertical"
        tabindex="-1"
        bind:this={tabList}
        onkeydown={handleTabKeydown}
      >
        {#each pillConsole.tabs as tab (tab.key)}
          <button
            type="button"
            class="tab"
            role="tab"
            id={`pill-tab-${tab.key}`}
            aria-controls="pill-panel"
            aria-selected={activeTab === tab.key}
            aria-label={tab.label}
            aria-describedby={`pill-tab-desc-${tab.key}`}
            tabindex={activeTab === tab.key ? 0 : -1}
            onclick={() => selectTab(tab.key)}
          >
            <span class="tab__index" aria-hidden="true">{tab.index}</span>
            <span class="tab__content">
              <span class="tab__label" aria-hidden="true">{tab.label}</span>
              <span class="tab__description" id={`pill-tab-desc-${tab.key}`}>{tab.description}</span>
              <span class="tab__meta" aria-hidden="true">{tab.meta}</span>
            </span>
          </button>
        {/each}
      </div>

      <div
        class="states__stage"
        id="pill-panel"
        role="tabpanel"
        aria-labelledby={`pill-tab-${activeTab}`}
        bind:this={stageEl}
      >
        <PillStage
          {mode}
          {idleVariant}
          {peekVariant}
          {botState}
          {botActive}
          {step}
          {stepCount}
        />
      </div>
    </div>
  </div>
</section>

<style>
  .states {
    padding-block: 64px;
  }

  .states__head {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(280px, 400px);
    gap: 48px;
    align-items: end;
    margin-bottom: 40px;
  }

  .states__intro {
    max-width: 400px;
    color: var(--ink-3);
    font-size: 15px;
    line-height: 1.6;
  }

  .states__console {
    display: grid;
    grid-template-columns: minmax(300px, 380px) minmax(0, 1fr);
    gap: 40px;
    align-items: start;
  }

  .tabs {
    display: flex;
    flex-direction: column;
  }

  .tab {
    display: grid;
    grid-template-columns: 30px minmax(0, 1fr);
    gap: 14px;
    width: 100%;
    padding: 20px 0 20px 18px;
    border: 0;
    border-top: 1px solid var(--border);
    border-left: 2px solid transparent;
    background: transparent;
    color: inherit;
    text-align: left;
    cursor: pointer;
    transition: border-color 0.2s ease;
  }

  .tab:last-child {
    border-bottom: 1px solid var(--border);
  }

  .tab[aria-selected='true'] {
    border-left-color: var(--accent);
  }

  .tab:hover .tab__label {
    color: var(--ink);
  }

  .tab__index {
    padding-top: 3px;
    color: var(--ink-4);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
  }

  .tab__content {
    display: flex;
    flex-direction: column;
  }

  .tab__label {
    color: var(--ink-2);
    font-size: 18px;
    font-weight: 700;
    letter-spacing: -0.2px;
    line-height: 1.3;
    transition: color 0.2s ease;
  }

  .tab[aria-selected='true'] .tab__label {
    color: var(--ink);
  }

  .tab__description {
    margin-top: 6px;
    color: var(--ink-3);
    font-size: 13px;
    line-height: 1.6;
  }

  .tab__meta {
    margin-top: 10px;
    color: var(--ink-4);
    font-family: var(--font-mono);
    font-size: 10.5px;
    letter-spacing: 0.02em;
    line-height: 1.4;
    text-transform: uppercase;
  }

  .states__stage {
    min-width: 0;
  }

  @media (max-width: 1023px) {
    .states__head {
      grid-template-columns: 1fr;
      gap: 16px;
      margin-bottom: 28px;
    }

    .states__intro {
      max-width: none;
    }

    .states__console {
      grid-template-columns: 1fr;
      gap: 28px;
    }

    .tab {
      padding: 16px 0 16px 16px;
    }
  }
</style>
