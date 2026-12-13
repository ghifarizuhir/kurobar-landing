<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { pillConsole, storyIndex } from '../lib/content';
  import NotchLive from './NotchLive.svelte';
  import StoryClickThrough from './StoryClickThrough.svelte';
  // Unsplash photo by BoliviaInteligente (Unsplash License, free for commercial use).
  import blueAbstract from '../assets/figcraft/blue-abstract@2x.webp';
  import SectionHeader from './ui/SectionHeader.svelte';
  import type { IdleVariant, NotchMode, PeekVariant } from '../lib/pill';
  import type { IconName } from '../../../app/src/components/Icon.svelte';

  type ActKey = 'collapse' | 'ambient' | 'voice' | 'work';
  type PanelKey = 'notes' | 'media' | 'quota';
  type DemoVoiceState = 'listening' | 'thinking' | 'speaking';

  interface Step {
    mode: NotchMode;
    idleVariant?: IdleVariant;
    peekVariant?: PeekVariant;
    panel?: PanelKey;
    voiceState?: DemoVoiceState;
    voiceCopy?: string;
    click?: boolean;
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
      {
        mode: 'expanded',
        voiceState: 'listening',
        voiceCopy: 'Listening… release or click to send'
      },
      { mode: 'expanded', voiceState: 'thinking', voiceCopy: 'Processing voice…' },
      {
        mode: 'expanded',
        voiceState: 'speaking',
        voiceCopy: '“Dentist is at 14:30. Claude quota is at 38%.”'
      }
    ],
    work: [
      { mode: 'expanded', panel: 'notes' },
      { mode: 'expanded', panel: 'media' },
      { mode: 'expanded', panel: 'quota' },
      { mode: 'idle', click: true }
    ]
  };

  const ACTS: Act[] = pillConsole.tabs.map((tab) => ({
    ...tab,
    steps: STEPS[tab.key]
  }));
  const PEEKS: Record<PeekVariant, { icon: IconName; label: string; value: string; accentColor: string }> = {
    battery: { icon: 'battery-bolt', label: 'Battery Charging', value: '84%', accentColor: 'var(--status-green)' },
    bluetooth: { icon: 'bluetooth', label: 'Headphones', value: '68%', accentColor: 'var(--accent)' },
    caps: { icon: 'capslock', label: 'Caps Lock on', value: 'ABC', accentColor: 'var(--status-amber)' },
    ai: { icon: 'sparkles-ai', label: 'Claude Quota', value: '86%', accentColor: 'var(--status-amber)' }
  };

  const ACT_COUNT = ACTS.length;
  const NAV_HEIGHT = 72;
  const STEP_HYSTERESIS = 0.06;

  let sectionEl = $state<HTMLElement | undefined>();
  let scrollEl = $state<HTMLElement | undefined>();
  let stickyEl = $state<HTMLElement | undefined>();

  let reduced = $state(false);
  let mobile = $state(false);
  let inView = $state(true);
  let visible = $state(true);
  let progress = $state(0);
  let notchScale = $state(1);
  let activeActIndex = $state(0);
  let stepIndex = $state(0);

  let mode = $state<NotchMode>('idle');
  let idleVariant = $state<IdleVariant>('mascot');
  let peekVariant = $state<PeekVariant>('battery');
  let panel = $state<PanelKey | undefined>(undefined);
  let voiceState = $state<DemoVoiceState | undefined>(undefined);
  let voiceCopy = $state<string | undefined>(undefined);
  let clickThrough = $state(false);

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
    panel = step.panel;
    voiceState = step.voiceState;
    voiceCopy = step.voiceCopy;
    clickThrough = step.click ?? false;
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

    // Keep the expanded shell a small window on the desktop, not a billboard.
    notchScale = mobile
      ? Math.min(0.62, window.innerWidth / 640)
      : clamp((window.innerWidth - 64) / 900, 1, 1.2);

    const sectionRect = sectionEl.getBoundingClientRect();
    const dark = sectionRect.top <= NAV_HEIGHT + 2 && sectionRect.bottom > NAV_HEIGHT + 8;
    document.documentElement.dataset.navTheme = dark ? 'dark' : 'light';

    if (!scrollEl) return;

    const scrollRect = scrollEl.getBoundingClientRect();
    const stickyHeight = Math.max(1, window.innerHeight - NAV_HEIGHT);
    const distance = Math.max(1, scrollRect.height - stickyHeight);
    const p = clamp((NAV_HEIGHT - scrollRect.top) / distance, 0, 1);

    progress = p;
    updateStep(p);
  }

  onMount(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const narrow = window.matchMedia('(max-width: 767px)');
    reduced = motion.matches;
    mobile = narrow.matches;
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

    const onNarrowChange = () => {
      mobile = narrow.matches;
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
    narrow.addEventListener('change', onNarrowChange);

    update();
    if (reduced) void tick().then(update);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      observer?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motion.removeEventListener('change', onMotionChange);
      narrow.removeEventListener('change', onNarrowChange);
      delete document.documentElement.dataset.navTheme;
    };
  });

  const staticSteps: Step[] = [STEPS.collapse[1], STEPS.ambient[2], STEPS.voice[2], STEPS.work[0]];
</script>

<section class="states" id="features" bind:this={sectionEl}>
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
          <div class="static-act__stage" data-mode={step.mode}>
            <div class="film film--static" inert aria-hidden="true">
              <img class="film__wall" src={blueAbstract} alt="" aria-hidden="true" loading="lazy" />
              <div class="film__scrim" aria-hidden="true"></div>
              {#if step.click}
                <StoryClickThrough live={false} scale={mobile ? 0.62 : 0.75} />
              {/if}
              <div class="film__notch">
                <NotchLive
                  state={step.mode}
                  idleReminder={step.idleVariant === 'reminder' ? '19:30' : null}
                  peek={PEEKS[step.peekVariant ?? 'battery']}
                  panel={step.panel}
                  voiceState={step.voiceState}
                  voiceCopy={step.voiceCopy}
                />
              </div>
            </div>
          </div>
          <p class="fcap on"><b>{act.title}</b> {act.description}</p>
        </article>
      {/each}
    </div>
  {:else}
    <div class="states__scroll" bind:this={scrollEl}>
      <div class="states__sticky" bind:this={stickyEl}>
        <div class="display" inert aria-hidden="true">
          <span class="display__cam" aria-hidden="true"></span>
          <div class="film" data-mode={mode} style:--amb-y={`${progress * -48}px`}>
            <img
              class="film__wall"
              src={blueAbstract}
              alt=""
              aria-hidden="true"
              loading="lazy"
            />
            <div class="film__scrim" aria-hidden="true"></div>

            {#if clickThrough}
              <StoryClickThrough live={inView && visible && !reduced} scale={notchScale} />
            {/if}

            <div class="film__notch" style:transform={`scale(${notchScale})`}>
              <NotchLive
                state={mode}
                idleReminder={idleVariant === 'reminder' ? '19:30' : null}
                peek={PEEKS[peekVariant]}
                {panel}
                live={inView && visible}
                {voiceState}
                {voiceCopy}
              />
            </div>
          </div>
        </div>

        <div class="fcaps" aria-live="polite">
          {#each ACTS as act, index (act.key)}
            <p
              class="fcap"
              class:on={activeActIndex === index}
              aria-hidden={activeActIndex === index ? undefined : 'true'}
            >
              <b>{act.title}</b> {act.description}
            </p>
          {/each}
        </div>
      </div>
    </div>
  {/if}

  <ul class="story-index" aria-label="What the pill covers">
    {#each storyIndex as item (item.key)}
      <li class="story-index__item">
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </li>
    {/each}
  </ul>
</section>

<style>
  .states {
    --ease: cubic-bezier(0.22, 1, 0.36, 1);
    scroll-margin-top: 72px;
    position: relative;
    isolation: isolate;
    background: #080b0f;
    color: var(--dark-ink);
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
    height: 480vh;
  }

  /* Oversized sticky stage: window is wider than the viewport and cropped. */
  .states__sticky {
    position: sticky;
    top: 72px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: clamp(24px, 4vh, 44px);
    height: calc(100svh - 72px);
    overflow: hidden;
    background:
      radial-gradient(54% 44% at 50% 0%, rgba(72, 98, 255, 0.16), transparent 70%),
      radial-gradient(38% 30% at 16% 12%, rgba(191, 90, 242, 0.07), transparent 72%),
      #06080c;
  }

  /* Gradient overlay: the window bottom dissolves into the caption, no black box. */
  .states__sticky::after {
    content: '';
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 1;
    height: 54%;
    background: linear-gradient(
      180deg,
      rgba(4, 7, 12, 0) 0%,
      rgba(4, 7, 12, 0.32) 34%,
      rgba(4, 7, 12, 0.76) 68%,
      rgba(4, 7, 12, 0.96) 100%
    );
    pointer-events: none;
  }

  .display {
    position: relative;
    flex: 0 0 auto;
    width: 132vw;
    height: clamp(420px, 58vh, 560px);
    overflow: hidden;
    border-radius: 30px;
    background: linear-gradient(180deg, #4a4d56 0, #2b2d34 12px, #1a1b20 74%, #15161a 100%);
    box-shadow:
      inset 0 1px 0 rgba(255, 255, 255, 0.16),
      0 -1px 0 rgba(255, 255, 255, 0.06),
      0 -28px 80px -32px rgba(96, 120, 255, 0.42),
      0 40px 100px -30px rgba(0, 0, 0, 0.9);
  }

  .display::before {
    content: '';
    position: absolute;
    inset: 2px 2px 0;
    border-radius: 28px 28px 0 0;
    background: #050506;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.03);
  }

  .display__cam {
    position: absolute;
    top: 7px;
    left: 50%;
    z-index: 4;
    width: 6px;
    height: 6px;
    margin-left: -3px;
    border-radius: 50%;
    background: radial-gradient(circle at 40% 40%, #2b3a55, #0b0f18 72%);
    box-shadow: 0 0 0 1.5px #0c0d10;
  }

  .film {
    position: absolute;
    inset: 17px 16px 0;
    overflow: hidden;
    border-radius: 14px 14px 0 0;
    background: #080b0f;
  }

  .film__wall {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 50%;
    transform: translate3d(0, calc(var(--amb-y, 0px) * 0.5), 0) scale(1.15);
    filter: brightness(0.9) saturate(1.04) contrast(1.02);
    will-change: transform;
    pointer-events: none;
  }

  .film__scrim {
    position: absolute;
    inset: 0;
    z-index: 1;
    background: radial-gradient(
      120% 88% at 50% 6%,
      transparent 55%,
      rgba(3, 5, 10, 0.32) 100%
    );
    pointer-events: none;
  }

  .film__notch {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 2;
    display: flex;
    justify-content: center;
    width: 100%;
    transform-origin: top center;
  }

  .film--static {
    position: relative;
    inset: auto;
    width: 100%;
    height: 230px;
    border: 10px solid #050506;
    border-radius: 20px;
    box-shadow:
      0 0 0 2px #2c2e35,
      0 0 0 3px rgba(255, 255, 255, 0.05),
      0 26px 60px -28px rgba(0, 0, 0, 0.9);
  }

  .film--static .film__notch {
    transform: scale(0.75);
  }

  /* Caption below the window, like Nusa: bold lead + muted sentence. */
  .fcaps {
    position: relative;
    z-index: 2;
    display: grid;
    flex: 0 0 auto;
    width: min(760px, calc(100% - 48px));
    text-align: center;
  }

  .fcap {
    grid-area: 1 / 1;
    max-width: 760px;
    margin: 0 auto;
    color: var(--dark-ink-2);
    font-size: clamp(17px, 1.8vw, 21px);
    line-height: 1.5;
    text-wrap: balance;
    opacity: 0;
    transform: translateY(10px);
    transition:
      opacity 0.5s ease,
      transform 0.7s var(--ease);
  }

  .fcap.on {
    opacity: 1;
    transform: none;
  }

  .fcap b {
    color: var(--dark-ink);
    font-weight: 600;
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
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 26px;
    padding-top: 48px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
  }

  .static-act__stage {
    display: flex;
    justify-content: center;
    width: 100%;
  }

  /* The four everyday features stay scannable without becoming a second section. */
  .story-index {
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    width: min(1040px, calc(100% - 48px));
    margin: 0 auto;
    padding: 0 0 104px;
    list-style: none;
  }

  .story-index__item {
    padding: 24px 0;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    min-width: 0;
  }

  .story-index__item:nth-child(odd) {
    padding-right: clamp(24px, 4vw, 56px);
  }

  .story-index__item:nth-child(even) {
    padding-left: clamp(24px, 4vw, 56px);
    border-left: 1px solid rgba(255, 255, 255, 0.1);
  }

  .story-index h3 {
    color: var(--dark-ink);
    font-size: 15px;
    font-weight: 600;
    line-height: 1.4;
  }

  .story-index p {
    margin-top: 6px;
    color: var(--dark-ink-2);
    font-size: 14px;
    line-height: 1.55;
    text-wrap: pretty;
  }

  .story-index__item:nth-child(-n + 2) {
    padding-top: 0;
  }

  @media (max-width: 1023px) {
    .states__head {
      padding: 72px 0 44px;
    }

    .states__scroll {
      height: 420vh;
    }

    .static-act {
      gap: 22px;
    }
  }

  @media (max-width: 767px) {
    .states__head {
      padding: 56px 0 36px;
    }

    .states__sticky {
      gap: 22px;
    }

    .display {
      height: clamp(230px, 28svh, 280px);
    }

    .states__sticky::after {
      height: 46%;
    }

    .fcaps {
      width: calc(100% - 40px);
    }

    .story-index {
      grid-template-columns: 1fr;
      width: calc(100% - 40px);
      padding-bottom: 72px;
    }

    .story-index__item {
      padding: 18px 0;
    }

    .story-index__item:first-child {
      padding-top: 0;
    }

    .story-index__item:nth-child(odd),
    .story-index__item:nth-child(even) {
      padding-right: 0;
      padding-left: 0;
      border-left: 0;
    }

    .fcap {
      font-size: 16px;
    }

    .film--static {
      height: 250px;
    }

    .film--static .film__notch {
      transform: scale(0.62);
    }

    .states__static {
      gap: 36px;
      padding: 16px 20px 72px;
    }

    .static-act {
      gap: 18px;
      padding-top: 32px;
    }
  }

  @media (max-height: 860px) and (min-width: 768px) {
    .display {
      height: clamp(380px, 54vh, 520px);
    }

    .fcap {
      font-size: 19px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .fcap {
      transform: none;
      transition: none;
    }
  }
</style>
