<script lang="ts">
  import NotchShell from '../../../../app/src/components/NotchShell.svelte';
  import IdlePill from '../../../../app/src/components/IdlePill.svelte';

  interface Props {
    active?: boolean;
  }

  let { active = false }: Props = $props();

  const noop = () => {};
</script>

<div class="trigger" class:live={active}>
  <div class="pill-wrap">
    <div class="pill">
      <NotchShell notchState="idle" onStateChange={noop}>
        <IdlePill clock="18:59" />
      </NotchShell>
    </div>

    <span class="tap" aria-hidden="true"></span>

    <span class="cursor" aria-hidden="true">
      <svg width="18" height="22" viewBox="0 0 18 22">
        <path
          d="M2 1.5 15.5 12l-6.1.9 3.2 6.3-2.7 1.3-3.1-6.3-4.8 4.2z"
          fill="#ffffff"
          stroke="#050608"
          stroke-width="1.2"
          stroke-linejoin="round"
        />
      </svg>
    </span>
  </div>

  <span class="hint">Click the pill or hold to talk</span>
</div>

<style>
  .trigger {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    transform: scale(1.12);
  }

  .pill-wrap {
    position: relative;
    display: flex;
    justify-content: center;
    width: 158px;
    height: 42px;
  }

  .pill {
    position: relative;
    z-index: 2;
  }

  .pill::after {
    content: '';
    position: absolute;
    inset: -6px -8px;
    border: 1px solid transparent;
    border-radius: 21px;
    pointer-events: none;
  }

  .live .pill::after {
    animation: pill-ring 6s ease-in-out infinite;
  }

  @keyframes pill-ring {
    0%,
    24% {
      border-color: transparent;
      box-shadow: 0 0 0 0 rgba(10, 132, 255, 0);
    }
    36%,
    56% {
      border-color: rgba(10, 132, 255, 0.4);
      box-shadow: 0 0 0 4px rgba(10, 132, 255, 0.07);
    }
    72%,
    100% {
      border-color: transparent;
      box-shadow: 0 0 0 0 rgba(10, 132, 255, 0);
    }
  }

  .cursor {
    position: absolute;
    z-index: 3;
    top: 72%;
    left: 68%;
    filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.22));
  }

  .live .cursor {
    animation: cursor-tap 6s cubic-bezier(0.45, 0.05, 0.25, 1) infinite;
  }

  @keyframes cursor-tap {
    0%,
    18% {
      top: 72%;
      left: 68%;
    }
    32%,
    58% {
      top: 50%;
      left: 50%;
    }
    74%,
    100% {
      top: 72%;
      left: 68%;
    }
  }

  .tap {
    position: absolute;
    z-index: 1;
    top: 50%;
    left: 50%;
    width: 34px;
    height: 34px;
    margin: -17px 0 0 -17px;
    border: 1px solid rgba(10, 132, 255, 0.65);
    border-radius: 50%;
    opacity: 0;
    pointer-events: none;
  }

  .live .tap {
    animation: tap-ring 6s linear infinite;
  }

  @keyframes tap-ring {
    0%,
    30% {
      opacity: 0;
      transform: scale(0.3);
    }
    36% {
      opacity: 1;
      transform: scale(0.5);
    }
    48% {
      opacity: 0;
      transform: scale(1.7);
    }
    100% {
      opacity: 0;
      transform: scale(1.7);
    }
  }

  .hint {
    position: relative;
    z-index: 2;
    display: inline-flex;
    align-items: center;
    height: 24px;
    padding: 0 12px;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.72);
    box-shadow: 0 2px 8px -4px rgba(15, 23, 42, 0.18);
    color: var(--ink-3);
    font-size: 11px;
    font-weight: 600;
    white-space: nowrap;
  }
</style>
