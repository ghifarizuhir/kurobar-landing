<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    index: string;
    label: string;
    body: string;
    live?: boolean;
    children: Snippet;
  }

  let { index, label, body, live = false, children }: Props = $props();
</script>

<article class="workflow-step" class:is-live={live}>
  <div class="workflow-step__rail" aria-hidden="true">
    <span class="workflow-step__node">{index}</span>
  </div>

  <div class="workflow-step__stage" data-index={index} aria-hidden="true" inert>
    <div class="workflow-step__visual">
      {@render children()}
    </div>
  </div>

  <div class="workflow-step__caption">
    <h3 class="workflow-step__tag">{index} · {label}</h3>
    <p class="workflow-step__body">{body}</p>
  </div>
</article>

<style>
  .workflow-step {
    display: flex;
    flex-direction: column;
    min-width: 0;
  }

  .workflow-step__rail {
    position: relative;
    z-index: 1;
    display: flex;
    justify-content: center;
    height: 32px;
  }

  .workflow-step__node {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    border: 1px solid var(--border-strong);
    border-radius: 50%;
    background: var(--bg-subtle);
    color: var(--ink-3);
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.04em;
  }

  .is-live .workflow-step__node {
    animation: node-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @keyframes node-in {
    from {
      border-color: var(--border-strong);
      box-shadow: 0 0 0 0 rgba(10, 132, 255, 0);
      color: var(--ink-3);
    }
    to {
      border-color: rgba(10, 132, 255, 0.45);
      box-shadow: 0 0 0 5px rgba(10, 132, 255, 0.06);
      color: var(--ink);
    }
  }

  .workflow-step__stage {
    /* App tokens for the real notch components inside the stage. */
    --notch-fill: #000000;
    --ink-primary: #ffffff;
    --ink-dim: rgba(255, 255, 255, 0.65);
    --ink-faint: rgba(255, 255, 255, 0.4);
    --accent: #0a84ff;
    --status-green: #30d158;
    --status-amber: #ff9f0a;
    --ring-track: #303030;
    --ring-ample: #00ff88;
    --surface-card: rgba(255, 255, 255, 0.08);
    --bot-bezel: #8b9d9f;
    --bot-depth: #4b585a;
    --bot-visor: #181a1d;
    --bot-thinking: #bf5af2;
    --bot-thinking-eye: #e9d5ff;
    --bot-listening-eye: #6ee7ff;
    --font-sans: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    --font-mono: 'IBM Plex Mono', 'Cascadia Mono', Consolas, monospace;
    --r-idle: 15px;
    --r-icon-btn: 22px;

    position: relative;
    z-index: 1;
    display: grid;
    place-items: center;
    height: 210px;
    margin-top: 4px;
  }

  /* Oversized step number watermark, no card chrome. */
  .workflow-step__stage::before {
    content: attr(data-index);
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: rgba(15, 23, 42, 0.035);
    -webkit-text-stroke: 1px rgba(15, 23, 42, 0.055);
    font-size: clamp(110px, 11vw, 150px);
    font-weight: 800;
    letter-spacing: -0.07em;
    line-height: 1;
    user-select: none;
    pointer-events: none;
  }

  .workflow-step__stage::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(15, 23, 42, 0.12) 1px, transparent 1px);
    background-size: 18px 18px;
    opacity: 0.55;
    mask-image: radial-gradient(58% 62% at 50% 48%, #000 20%, transparent 75%);
    pointer-events: none;
  }

  .workflow-step__visual {
    position: relative;
    z-index: 1;
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
  }

  .workflow-step__caption {
    display: flex;
    flex-direction: column;
    gap: 7px;
    max-width: 42ch;
    padding-top: 4px;
  }

  .workflow-step__tag {
    color: var(--ink);
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.02em;
    line-height: 1.4;
  }

  .workflow-step__body {
    color: var(--ink-3);
    font-size: 14.5px;
    line-height: 1.6;
  }

  @media (max-width: 899px) {
    .workflow-step__stage {
      height: 190px;
    }

    .workflow-step__caption {
      max-width: 520px;
    }
  }
</style>
