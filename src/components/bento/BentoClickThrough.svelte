<script lang="ts">
  import IdlePill from '../../../../app/src/components/IdlePill.svelte';

  interface Props {
    active?: boolean;
  }

  let { active = false }: Props = $props();
</script>

<div class="click" class:live={active}>
  <div class="win">
    <span class="size">560 × 284 px</span>
    <span class="status">
      <span class="status__item out">pass-through</span>
      <span class="status__item in">capture</span>
    </span>

    <span class="zone"></span>
    <div class="pill">
      <IdlePill clock="18:59" />
    </div>

    <span class="tap tap--out"></span>
    <span class="tap tap--in"></span>

    <div class="cursor">
      <svg width="18" height="22" viewBox="0 0 18 22" aria-hidden="true">
        <path
          d="M2 1.5 15.5 12l-6.1.9 3.2 6.3-2.7 1.3-3.1-6.3-4.8 4.2z"
          fill="#ffffff"
          stroke="#050608"
          stroke-width="1.2"
          stroke-linejoin="round"
        />
      </svg>
    </div>

    <span class="foot foot--left">transparent OS window</span>
    <span class="foot foot--right">region-masked input</span>
  </div>
</div>

<style>
  .click {
    height: 100%;
  }

  .win {
    position: relative;
    height: 100%;
    overflow: hidden;
    border: 1px dashed rgba(148, 163, 184, 0.34);
    border-radius: 16px;
    background:
      radial-gradient(70% 90% at 50% 0%, rgba(50, 84, 160, 0.16), transparent 70%),
      rgba(9, 12, 18, 0.6);
  }

  .win::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(148, 163, 184, 0.16) 1px, transparent 1px);
    background-size: 16px 16px;
    mask-image: radial-gradient(80% 80% at 50% 50%, #000 35%, transparent 100%);
    pointer-events: none;
  }

  .size,
  .status,
  .foot {
    position: absolute;
    z-index: 3;
    color: var(--ink-faint);
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.04em;
  }

  .size {
    top: 11px;
    left: 13px;
  }

  .status {
    top: 8px;
    right: 10px;
    display: grid;
    height: 20px;
    font-family: var(--font-sans);
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }

  .status__item {
    grid-area: 1 / 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: 20px;
    padding: 0 8px;
    border-radius: 10px;
  }

  .status__item.out {
    background: rgba(10, 132, 255, 0.12);
    color: #6db5ff;
    opacity: 0;
  }

  .status__item.in {
    background: rgba(48, 209, 88, 0.12);
    color: var(--status-green);
    opacity: 1;
  }

  .zone {
    position: absolute;
    top: calc(24% - 8px);
    left: 50%;
    z-index: 1;
    width: 168px;
    height: 46px;
    margin-left: -84px;
    border: 1px dashed rgba(10, 132, 255, 0.55);
    border-radius: 23px;
    background: rgba(10, 132, 255, 0.055);
  }

  .pill {
    position: absolute;
    top: 24%;
    left: 50%;
    z-index: 2;
    width: 150px;
    height: 30px;
    margin-left: -75px;
    border-radius: 15px;
    background: #000000;
    box-shadow:
      0 0 0 1px rgba(255, 255, 255, 0.08),
      0 12px 28px -12px rgba(0, 0, 0, 0.9);
  }

  .cursor {
    position: absolute;
    top: 27%;
    left: 50%;
    z-index: 4;
    filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.45));
  }

  .tap {
    position: absolute;
    z-index: 3;
    width: 44px;
    height: 44px;
    margin: -22px 0 0 -22px;
    border-radius: 50%;
    opacity: 0;
    pointer-events: none;
  }

  .tap--out {
    top: 58%;
    left: 36%;
    border: 1px solid rgba(10, 132, 255, 0.7);
  }

  .tap--in {
    top: 27%;
    left: 50%;
    border: 1px solid rgba(48, 209, 88, 0.8);
  }

  .foot {
    bottom: 10px;
  }

  .foot--left {
    left: 13px;
  }

  .foot--right {
    right: 13px;
  }

  .live .cursor {
    animation: cursor-tour 9.6s cubic-bezier(0.45, 0.05, 0.25, 1) infinite;
  }

  @keyframes cursor-tour {
    0%,
    10% {
      top: 74%;
      left: 72%;
    }
    24%,
    36% {
      top: 58%;
      left: 36%;
    }
    50%,
    64% {
      top: 27%;
      left: 50%;
    }
    82%,
    100% {
      top: 74%;
      left: 72%;
    }
  }

  .live .tap--out {
    animation: tap-out 9.6s linear infinite;
  }

  @keyframes tap-out {
    0%,
    23% {
      opacity: 0;
      transform: scale(0.25);
    }
    26% {
      opacity: 1;
      transform: scale(0.4);
    }
    35% {
      opacity: 0;
      transform: scale(1.7);
    }
    100% {
      opacity: 0;
      transform: scale(1.7);
    }
  }

  .live .tap--in {
    animation: tap-in 9.6s linear infinite;
  }

  @keyframes tap-in {
    0%,
    49% {
      opacity: 0;
      transform: scale(0.25);
    }
    52% {
      opacity: 1;
      transform: scale(0.4);
    }
    61% {
      opacity: 0;
      transform: scale(1.7);
    }
    100% {
      opacity: 0;
      transform: scale(1.7);
    }
  }

  .live .status__item.out {
    animation: status-out 9.6s linear infinite;
  }

  @keyframes status-out {
    0%,
    44% {
      opacity: 1;
    }
    48%,
    72% {
      opacity: 0;
    }
    80%,
    100% {
      opacity: 1;
    }
  }

  .live .status__item.in {
    animation: status-in 9.6s linear infinite;
  }

  @keyframes status-in {
    0%,
    44% {
      opacity: 0;
    }
    48%,
    72% {
      opacity: 1;
    }
    80%,
    100% {
      opacity: 0;
    }
  }

  .live .zone {
    animation: zone-pulse 2.6s ease-in-out infinite;
  }

  @keyframes zone-pulse {
    0%,
    100% {
      border-color: rgba(10, 132, 255, 0.45);
      box-shadow: 0 0 0 0 rgba(10, 132, 255, 0);
    }
    50% {
      border-color: rgba(10, 132, 255, 0.8);
      box-shadow: 0 0 0 5px rgba(10, 132, 255, 0.06);
    }
  }

  @media (max-width: 767px) {
    .foot--right {
      display: none;
    }

    .status {
      top: 6px;
      right: 7px;
      font-size: 8.5px;
    }

    .size {
      top: 9px;
      left: 10px;
      font-size: 9.5px;
    }
  }
</style>
