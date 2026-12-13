<script lang="ts">
  import { onMount } from 'svelte';
  import type { Snippet } from 'svelte';

  interface Props {
    variant?: 'shell' | 'diagram';
    wash?: boolean;
    children: Snippet<[boolean]>;
  }

  let { variant = 'shell', wash = false, children }: Props = $props();

  let frameEl: HTMLDivElement;
  let active = $state(false);

  onMount(() => {
    if (!frameEl) return;

    // Reduced motion: keep the panels in their final, static state.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        active = entry.isIntersecting;
      },
      { threshold: 0.35 }
    );

    observer.observe(frameEl);
    return () => observer.disconnect();
  });
</script>

<div
  class="bento-frame"
  class:bento-frame--diagram={variant === 'diagram'}
  class:is-live={active}
  bind:this={frameEl}
  inert
  aria-hidden="true"
>
  {#if wash}
    <span class="wash"></span>
  {/if}

  <div class="bento-content">
    {@render children(active)}
  </div>
</div>

<style>
  .bento-frame {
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
    --bento-pad: clamp(20px, 2.2vw, 30px);

    position: relative;
    height: clamp(272px, 20vw, 292px);
    overflow: hidden;
    border-radius: 26px;
    background: linear-gradient(180deg, #0a0c10 0%, #050608 100%);
    box-shadow:
      inset 0 0 0 1px rgba(255, 255, 255, 0.055),
      inset 0 1px 0 rgba(255, 255, 255, 0.07),
      0 32px 70px -44px rgba(2, 6, 23, 0.62);
    color: var(--ink-primary);
    contain: layout paint;
    user-select: none;
  }

  /* The shell (ExpandedShell) owns its own padding: 14px 20px 18px. */
  .bento-frame--diagram {
    padding: var(--bento-pad);
  }

  .bento-content {
    position: relative;
    z-index: 1;
    height: 100%;
  }

  .wash {
    position: absolute;
    inset: 0;
    z-index: 0;
    background:
      radial-gradient(52% 64% at 18% 8%, rgba(98, 68, 235, 0.5), transparent 72%),
      radial-gradient(58% 70% at 88% 92%, rgba(10, 132, 255, 0.26), transparent 74%),
      radial-gradient(40% 50% at 60% 50%, rgba(28, 212, 255, 0.12), transparent 70%);
  }

  .is-live .wash {
    animation: wash-drift 16s ease-in-out infinite alternate;
  }

  @keyframes wash-drift {
    0% {
      transform: translate3d(-2%, -1%, 0) scale(1.02);
    }
    100% {
      transform: translate3d(2%, 2%, 0) scale(1.06);
    }
  }

  @media (min-width: 768px) and (max-width: 1023px) {
    .bento-frame {
      height: 300px;
    }
  }

  @media (max-width: 767px) {
    .bento-frame {
      --bento-pad: 20px;
      height: 272px;
      border-radius: 22px;
    }
  }
</style>
