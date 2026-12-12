<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { pillConsole } from '../lib/content';
  import PillStage from './PillStage.svelte';
  import SectionHeader from './ui/SectionHeader.svelte';
  import type { BotState } from './VectorBot.svelte';
  import type { IdleVariant, NotchMode, PeekVariant } from '../lib/pill';

  type ActKey = 'collapse' | 'ambient' | 'voice';

  interface Step {
    mode: NotchMode;
    idleVariant?: IdleVariant;
    peekVariant?: PeekVariant;
    botState?: BotState;
  }

  interface Act {
    key: ActKey;
    index: string;
    label: string;
    title: string;
    description: string;
    meta: string;
    steps: Step[];
  }

  const STEPS: Record<ActKey, Step[]> = {
    collapse: [
      { mode: 'idle', idleVariant: 'mascot' },
      { mode: 'idle', idleVariant: 'reminder' },
      { mode: 'mini' }
    ],
    ambient: [
      { mode: 'media' },
      { mode: 'volume' },
      { mode: 'peek', peekVariant: 'battery' },
      { mode: 'task' }
    ],
    voice: [
      { mode: 'expanded', botState: 'idle' },
      { mode: 'expanded', botState: 'listening' },
      { mode: 'expanded', botState: 'thinking' },
      { mode: 'expanded', botState: 'speaking' },
      { mode: 'expanded', botState: 'proactive' }
    ]
  };

  const ACTS: Act[] = pillConsole.tabs.map((tab) => ({
    ...tab,
    steps: STEPS[tab.key]
  }));
  const ACT_COUNT = ACTS.length;
  const NAV_HEIGHT = 72;
  const STEP_HYSTERESIS = 0.06;

  let sectionEl = $state<HTMLElement | undefined>();
  let scrollEl = $state<HTMLElement | undefined>();
  let stickyEl = $state<HTMLElement | undefined>();

  let reduced = $state(false);
  let inView = $state(true);
  let visible = $state(true);
  let progress = $state(0);
  let activeActIndex = $state(0);
  let stepIndex = $state(0);

  let mode = $state<NotchMode>('idle');
  let idleVariant = $state<IdleVariant>('mascot');
  let peekVariant = $state<PeekVariant>('battery');
  let botState = $state<BotState>('idle');

  let botActive = $derived(activeActIndex === 2 && inView && visible && !reduced);
  let progressLabel = $derived(String(Math.round(progress * 100)).padStart(2, '0'));

  function clamp(value: number, min: number, max: number): number {
    return Math.min(Math.max(value, min), max);
  }

  function applyStep(actIndex: number, index: number) {
    const step = ACTS[actIndex].steps[index];
    activeActIndex = actIndex;
    stepIndex = index;
    mode = step.mode;
    idleVariant = step.idleVariant ?? 'mascot';
    peekVariant = step.peekVariant ?? 'battery';
    botState = step.botState ?? 'idle';
  }

  function updateStep(p: number) {
    if (reduced) return;

    const actIndex = Math.min(ACT_COUNT - 1, Math.floor(p * ACT_COUNT));
    const local = p * ACT_COUNT - actIndex;
    const steps = ACTS[actIndex].steps;
    let index = actIndex === activeActIndex ? stepIndex : 0;
    const raw = local * steps.length;

    while (index < steps.length - 1 && raw >= index + 1 + STEP_HYSTERESIS) {
      index += 1;
    }
    while (index > 0 && raw <= index - STEP_HYSTERESIS) {
      index -= 1;
    }

    if (actIndex !== activeActIndex || index !== stepIndex) {
      applyStep(actIndex, index);
    }
  }

  function update() {
    if (!sectionEl) return;

    const sectionRect = sectionEl.getBoundingClientRect();
    const dark = sectionRect.top <= NAV_HEIGHT + 2 && sectionRect.bottom > NAV_HEIGHT;
    document.documentElement.dataset.navTheme = dark ? 'dark' : 'light';

    if (!scrollEl) return;

    const scrollRect = scrollEl.getBoundingClientRect();
    const stickyHeight = Math.max(1, window.innerHeight - NAV_HEIGHT);
    const distance = Math.max(1, scrollRect.height - stickyHeight);
    const p = clamp((NAV_HEIGHT - scrollRect.top) / distance, 0, 1);

    progress = p;
    updateStep(p);
  }

  function scrollToAct(index: number) {
    if (!scrollEl) return;

    const rect = scrollEl.getBoundingClientRect();
    const stickyHeight = Math.max(1, window.innerHeight - NAV_HEIGHT);
    const distance = Math.max(1, rect.height - stickyHeight);
    const top =
      window.scrollY + rect.top - NAV_HEIGHT + (index / ACT_COUNT) * distance + 8;

    window.scrollTo({
      top,
      behavior: reduced ? 'auto' : 'smooth'
    });
  }

  onMount(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    reduced = motion.matches;
    visible = !document.hidden;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        update();
      });
    };

    const onVisibilityChange = () => {
      visible = !document.hidden;
      onScroll();
    };

    const onMotionChange = () => {
      reduced = motion.matches;
      void tick().then(() => {
        update();
        if (reduced) applyStep(0, 0);
      });
    };

    const observer =
      typeof IntersectionObserver === 'undefined' || !stickyEl
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              inView = entry.isIntersecting;
            },
            { threshold: 0.1 }
          );

    if (observer && stickyEl) observer.observe(stickyEl);

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    document.addEventListener('visibilitychange', onVisibilityChange);
    motion.addEventListener('change', onMotionChange);

    update();
    if (reduced) void tick().then(update);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motion.removeEventListener('change', onMotionChange);
      delete document.documentElement.dataset.navTheme;
    };
  });

  const staticSteps: Step[] = [STEPS.collapse[1], STEPS.ambient[2], STEPS.voice[0]];
</script>

<section class="states" id="features" bind:this={sectionEl}>
  <div class="states__atmosphere" aria-hidden="true"></div>

  <div class="container states__head">
    <SectionHeader
      eyebrow={pillConsole.eyebrow}
      title={pillConsole.title}
      align="center"
      tone="dark"
    />
    <p class="states__intro">{pillConsole.intro}</p>
  </div>

  {#if reduced}
    <div class="states__static">
      {#each ACTS as act, index (act.key)}
        {@const step = staticSteps[index]}
        <article class="static-act">
          <div class="static-act__stage">
            <PillStage
              mode={step.mode}
              idleVariant={step.idleVariant ?? 'mascot'}
              peekVariant={step.peekVariant ?? 'battery'}
              botState={step.botState ?? 'idle'}
              botActive={false}
            />
          </div>
          <div class="static-act__copy">
            <p class="act-copy__eyebrow">{act.index} / {act.label}</p>
            <h3 class="act-copy__title">{act.title}</h3>
            <p class="act-copy__body">{act.description}</p>
            <p class="act-copy__spec">{act.meta}</p>
          </div>
        </article>
      {/each}
    </div>
  {:else}
    <div class="states__scroll" bind:this={scrollEl}>
      <div class="states__sticky" bind:this={stickyEl}>
        <div class="states__meta" aria-hidden="true">
          <span>Pinned stage</span>
          <span class="states__meta-progress">Scroll {progressLabel}%</span>
        </div>

        <div class="states__pill">
          <PillStage {mode} {idleVariant} {peekVariant} {botState} {botActive} />
        </div>

        <div class="states__copy">
          {#each ACTS as act, index (act.key)}
            <div
              class="act-copy"
              class:act-copy--active={activeActIndex === index}
              aria-hidden={activeActIndex === index ? undefined : 'true'}
            >
              <p class="act-copy__eyebrow">{act.index} / {act.label}</p>
              <h3 class="act-copy__title">{act.title}</h3>
              <p class="act-copy__body">{act.description}</p>
              <p class="act-copy__spec">{act.meta}</p>
            </div>
          {/each}
        </div>

        <div class="states__rail">
          <div class="rail__labels">
            {#each ACTS as act, index (act.key)}
              <button
                type="button"
                class="rail__label"
                class:rail__label--active={activeActIndex === index}
                aria-current={activeActIndex === index ? 'step' : undefined}
                onclick={() => scrollToAct(index)}
              >
                {act.index} / {act.label.toUpperCase()}
              </button>
            {/each}
          </div>
          <div class="rail__track" aria-hidden="true">
            <span class="rail__tick" style:left="0%"></span>
            <span class="rail__tick" style:left="33.333%"></span>
            <span class="rail__tick" style:left="66.666%"></span>
            <span class="rail__tick" style:left="100%"></span>
            <span class="rail__fill" style:width={`${progress * 100}%`}></span>
            <span class="rail__marker" style:left={`${progress * 100}%`}></span>
          </div>
        </div>
      </div>
    </div>
  {/if}
</section>

<style>
  .states {
    --ease: cubic-bezier(0.22, 1, 0.36, 1);
    scroll-margin-top: 72px;
    --px: 1px;
    position: relative;
    isolation: isolate;
    background: #080b0f;
    color: var(--dark-ink);
  }

  .states__atmosphere {
    position: absolute;
    inset: 0;
    z-index: 0;
    overflow: hidden;
    pointer-events: none;
    background:
      radial-gradient(58% 34% at 50% 0%, rgba(10, 132, 255, 0.16), transparent 72%),
      radial-gradient(42% 42% at 76% 62%, rgba(191, 90, 242, 0.07), transparent 72%);
  }

  .states__atmosphere::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
    background-size: 120px 120px;
    mask-image: radial-gradient(72% 66% at 50% 18%, #000 0%, transparent 82%);
    -webkit-mask-image: radial-gradient(72% 66% at 50% 18%, #000 0%, transparent 82%);
  }

  .states__head,
  .states__scroll,
  .states__static {
    position: relative;
    z-index: 1;
  }

  .states__head {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 18px;
    padding: 96px 0 64px;
    text-align: center;
  }

  .states__intro {
    max-width: 620px;
    color: var(--dark-ink-2);
    font-size: 15px;
    line-height: 1.65;
  }

  .states__scroll {
    height: 360vh;
  }

  .states__sticky {
    position: sticky;
    top: 72px;
    display: flex;
    flex-direction: column;
    align-items: center;
    height: calc(100svh - 72px);
    padding: 24px 0;
  }

  .states__meta {
    position: absolute;
    top: 20px;
    right: max(24px, calc((100vw - 1200px) / 2));
    display: flex;
    gap: 18px;
    color: #64748b;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 500;
    letter-spacing: 1.2px;
    line-height: 1;
    text-transform: uppercase;
  }

  .states__meta-progress {
    color: var(--accent);
  }

  .states__pill {
    --px: clamp(0.55px, calc((100vw - 64px) / 900), 1.5px);
    display: flex;
    justify-content: center;
    width: 100%;
    margin-top: 18px;
  }

  .states__copy {
    display: grid;
    width: min(760px, 100% - 48px);
    margin-top: auto;
    padding-top: 24px;
    text-align: center;
  }

  .act-copy {
    grid-area: 1 / 1;
    opacity: 0;
    transform: translateY(10px);
    pointer-events: none;
    transition:
      opacity 0.35s ease,
      transform 0.35s var(--ease);
  }

  .act-copy--active {
    opacity: 1;
    transform: none;
  }

  .act-copy__eyebrow {
    color: var(--accent);
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 1.4px;
    line-height: 1.2;
    text-transform: uppercase;
  }

  .act-copy__title {
    margin-top: 10px;
    color: var(--dark-ink);
    font-size: clamp(30px, 3.2vw, 40px);
    font-weight: 700;
    letter-spacing: -1px;
    line-height: 1.1;
  }

  .act-copy__body {
    max-width: 640px;
    margin: 14px auto 0;
    color: var(--dark-ink-2);
    font-size: 15px;
    line-height: 1.65;
  }

  .act-copy__spec {
    margin-top: 18px;
    color: var(--accent);
    font-family: var(--font-mono);
    font-size: 10.5px;
    font-weight: 500;
    letter-spacing: 0.08em;
    line-height: 1.4;
    text-transform: uppercase;
  }

  .states__rail {
    width: min(1200px, 100% - 48px);
    margin-top: 18px;
  }

  .rail__labels {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }

  .rail__label {
    padding: 0;
    border: 0;
    background: none;
    color: #64748b;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 500;
    letter-spacing: 1.2px;
    line-height: 1.2;
    text-align: left;
    text-transform: uppercase;
    cursor: pointer;
    transition: color 0.2s ease;
  }

  .rail__label:hover {
    color: var(--dark-ink-2);
  }

  .rail__label--active {
    color: var(--dark-ink);
  }

  .rail__track {
    position: relative;
    height: 1px;
    margin-top: 10px;
    background: rgba(255, 255, 255, 0.1);
  }

  .rail__tick {
    position: absolute;
    top: -3px;
    width: 1px;
    height: 7px;
    background: rgba(255, 255, 255, 0.1);
    transform: translateX(-50%);
  }

  .rail__fill {
    position: absolute;
    top: 0;
    left: 0;
    height: 1px;
    background: var(--accent);
  }

  .rail__marker {
    position: absolute;
    top: -4px;
    width: 4px;
    height: 9px;
    border-radius: 2px;
    background: var(--accent);
    transform: translateX(-50%);
  }

  .states__static {
    display: flex;
    flex-direction: column;
    gap: 56px;
    max-width: 1040px;
    margin: 0 auto;
    padding: 24px 24px 96px;
  }

  .static-act {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: center;
    gap: 48px;
    padding-top: 48px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
  }

  .static-act__stage {
    --px: 0.7px;
    display: flex;
    justify-content: center;
    padding: 32px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 24px;
    background: #0f1218;
  }

  .static-act__copy {
    text-align: left;
  }

  .static-act__copy .act-copy__body {
    margin-left: 0;
  }

  @media (max-width: 1023px) {
    .states__head {
      padding: 72px 0 44px;
    }

    .states__meta {
      display: none;
    }

    .states__scroll {
      height: 320vh;
    }

    .static-act {
      grid-template-columns: 1fr;
      gap: 28px;
    }

    .static-act__stage {
      --px: 0.62px;
    }
  }

  @media (max-width: 767px) {
    .states__head {
      padding: 56px 0 36px;
    }

    .states__intro {
      font-size: 14px;
    }

    .states__scroll {
      height: 300vh;
    }

    .states__sticky {
      padding: 16px 0 18px;
    }

    .states__pill {
      --px: 0.55px;
      margin-top: 12px;
    }

    .states__copy {
      width: calc(100% - 40px);
      padding-top: 18px;
    }

    .act-copy__title {
      font-size: 30px;
      letter-spacing: -0.8px;
    }

    .act-copy__body {
      font-size: 14px;
      line-height: 1.55;
    }

    .act-copy__spec {
      margin-top: 14px;
      font-size: 9.5px;
    }

    .states__rail {
      width: calc(100% - 40px);
      margin-top: 14px;
    }

    .rail__labels {
      gap: 8px;
    }

    .rail__label {
      font-size: 8px;
      letter-spacing: 0.8px;
    }

    .states__static {
      gap: 36px;
      padding: 16px 20px 72px;
    }

    .static-act {
      padding-top: 32px;
    }

    .static-act__stage {
      --px: 0.55px;
      padding: 20px;
    }

    .static-act__copy .act-copy__title {
      font-size: 28px;
    }
  }

  @media (max-height: 860px) and (min-width: 768px) {
    .states__sticky {
      padding-block: 12px;
    }

    .states__pill {
      --px: clamp(0.5px, calc((100vw - 64px) / 1000), 1.25px);
      margin-top: 8px;
    }

    .act-copy__title {
      font-size: 32px;
    }

    .act-copy__body {
      font-size: 14px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .act-copy {
      transform: none;
      transition: none;
    }
  }
</style>
