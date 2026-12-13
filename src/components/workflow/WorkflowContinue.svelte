<script lang="ts">
  import NotchShell from '../../../../app/src/components/NotchShell.svelte';
  import Icon from '../../../../app/src/components/Icon.svelte';

  interface Props {
    active?: boolean;
  }

  let { active = false }: Props = $props();

  const noop = () => {};
</script>

<div class="continue" class:live={active}>
  <div class="mini">
    <NotchShell notchState="mini" onStateChange={noop} />
  </div>

  <div class="toast">
    <span class="check"><Icon name="check" size={11} /></span>
    <span class="title">Call Alex · 4:00 PM</span>
    <span class="badge">SQLITE</span>
  </div>
</div>

<style>
  .continue {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 18px;
    transform: scale(1.08);
  }

  .mini {
    position: relative;
    z-index: 1;
    filter: drop-shadow(0 4px 8px rgba(0, 0, 0, 0.18));
  }

  .live .mini {
    animation: mini-drop 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  @keyframes mini-drop {
    from {
      opacity: 0;
      transform: translateY(-5px) scaleX(0.8);
    }
    to {
      opacity: 1;
      transform: none;
    }
  }

  .toast {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 14px;
    border-radius: 12px;
    background: #0b0d10;
    box-shadow:
      inset 0 0 0 1px rgba(255, 255, 255, 0.06),
      0 16px 32px -20px rgba(0, 0, 0, 0.6);
    color: #ffffff;
  }

  .check {
    display: grid;
    place-items: center;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
    border: 1px solid rgba(48, 209, 88, 0.4);
    border-radius: 50%;
    background: rgba(48, 209, 88, 0.14);
    color: var(--status-green);
  }

  .live .check {
    animation: check-pop 5s ease-in-out infinite;
  }

  @keyframes check-pop {
    0%,
    62%,
    100% {
      transform: scale(1);
    }
    70% {
      transform: scale(1.22);
    }
    78% {
      transform: scale(1);
    }
  }

  .title {
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
  }

  .badge {
    padding: 2px 6px;
    border-radius: 999px;
    background: rgba(0, 255, 136, 0.1);
    color: var(--ring-ample);
    font-family: var(--font-mono);
    font-size: 8.5px;
    font-weight: 600;
    letter-spacing: 0.06em;
  }
</style>
