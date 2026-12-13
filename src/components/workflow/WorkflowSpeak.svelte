<script lang="ts">
  import VectorBot from '../../../../app/src/components/VectorBot.svelte';
  import EqualizerBars from '../../../../app/src/components/EqualizerBars.svelte';

  interface Props {
    active?: boolean;
  }

  let { active = false }: Props = $props();
</script>

<div class="speak" class:live={active}>
  <div class="capsule">
    <span class="bot">
      <VectorBot botState="speaking" active={active} />
    </span>
    <span class="eq">
      <EqualizerBars playing={active} color="#ffffff" />
    </span>
    <span class="label">“Reminder set”</span>
  </div>
</div>

<style>
  .speak {
    display: grid;
    place-items: center;
    transform: scale(1.08);
  }

  .capsule {
    position: relative;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 18px 8px 10px;
    border-radius: 999px;
    background: #0b0d10;
    box-shadow:
      inset 0 0 0 1px rgba(255, 255, 255, 0.06),
      0 16px 32px -18px rgba(0, 0, 0, 0.65);
    color: #ffffff;
  }

  .capsule::before {
    content: '';
    position: absolute;
    inset: -18px -24px;
    z-index: -1;
    border-radius: 999px;
    background: radial-gradient(50% 50% at 50% 50%, rgba(48, 209, 88, 0.18), transparent 72%);
    pointer-events: none;
  }

  .live .capsule::before {
    animation: voice-halo 2.6s ease-in-out infinite;
  }

  @keyframes voice-halo {
    0%,
    100% {
      opacity: 0.55;
      transform: scale(0.96);
    }
    50% {
      opacity: 1;
      transform: scale(1.04);
    }
  }

  .bot {
    display: grid;
    place-items: center;
    width: 42px;
    height: 42px;
    flex-shrink: 0;
  }

  .bot :global(.vector-bot) {
    width: 42px;
    height: 42px;
  }

  .speak:not(.live) :global(.seq),
  .speak:not(.live) :global(.tdot) {
    animation-play-state: paused;
  }

  .eq {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }

  .label {
    font-size: 11.5px;
    font-weight: 600;
    white-space: nowrap;
  }
</style>
