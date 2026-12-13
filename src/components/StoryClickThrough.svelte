<script lang="ts">
  interface Props {
    live?: boolean;
    /** Matches the notch scale so the window rect lines up with the real shell. */
    scale?: number;
  }

  let { live = false, scale = 1 }: Props = $props();
</script>

<!-- Diagram layer over the real desktop: the 560×284 window is transparent,
     the pill captures input, everything outside passes through. -->
<div class="click" class:live style:--s={scale} aria-hidden="true">
  <div class="win">
    <span class="size">560 × 284 px</span>

    <span class="status">
      <span class="status__item out">pass-through</span>
      <span class="status__item in">capture</span>
    </span>

    <span class="zone"></span>

    <span class="tap tap--out"></span>
    <span class="tap tap--in"></span>

    <div class="cursor">
      <svg width="18" height="22" viewBox="0 0 18 22" aria-hidden="true">
        <path
          d="M2 1.5 15.5 12l-6.1.9 3.2 6.3-2.7 1.3-3.1-6.3-4.8 4.2z"
          fill="#ffffff"
          stroke="#0f172a"
          stroke-width="1.2"
          stroke-linejoin="round"
        />
      </svg>
    </div>
  </div>
</div>

<style>
  .click {
    position: absolute;
    inset: 0;
    z-index: 3;
    pointer-events: none;
  }

  .win {
    position: absolute;
    top: 0;
    left: 50%;
    width: calc(560px * var(--s, 1));
    height: calc(284px * var(--s, 1));
    margin-left: calc(-280px * var(--s, 1));
    border: 1px dashed rgba(96, 165, 250, 0.65);
    border-top: 0;
    border-radius: 0 0 calc(32px * var(--s, 1)) calc(32px * var(--s, 1));
    background: rgba(10, 132, 255, 0.07);
    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.14) inset;
  }

  .size,
  .status {
    position: absolute;
    z-index: 3;
    font-family: var(--font-mono);
    font-size: 10px;
    letter-spacing: 0.04em;
  }

  .size {
    top: 10px;
    left: 14px;
    padding: 3px 7px;
    border-radius: 5px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: rgba(8, 11, 15, 0.7);
    color: #cbd5e1;
    backdrop-filter: blur(6px);
  }

  .status {
    top: 10px;
    right: 12px;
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
    background: rgba(10, 132, 255, 0.2);
    color: #8ec5ff;
    opacity: 0;
  }

  .status__item.in {
    background: rgba(48, 209, 88, 0.18);
    color: #6ee7a0;
    opacity: 1;
  }

  .zone {
    position: absolute;
    top: calc(6px * var(--s, 1));
    left: 50%;
    z-index: 1;
    width: calc(168px * var(--s, 1));
    height: calc(46px * var(--s, 1));
    margin-left: calc(-84px * var(--s, 1));
    border: 1px dashed rgba(96, 165, 250, 0.6);
    border-radius: calc(23px * var(--s, 1));
    background: rgba(10, 132, 255, 0.09);
  }

  .cursor {
    position: absolute;
    top: 62%;
    left: 64%;
    z-index: 4;
    filter: drop-shadow(0 3px 6px rgba(15, 23, 42, 0.28));
  }

  .tap {
    position: absolute;
    z-index: 3;
    width: 44px;
    height: 44px;
    margin: -22px 0 0 -22px;
    border-radius: 50%;
    opacity: 0;
  }

  .tap--out {
    top: 62%;
    left: 64%;
    border: 1px solid rgba(10, 132, 255, 0.7);
  }

  .tap--in {
    top: calc(21px * var(--s, 1));
    left: 50%;
    border: 1px solid rgba(48, 209, 88, 0.8);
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
      top: 62%;
      left: 64%;
    }
    50%,
    64% {
      top: 21px;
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
    .size {
      display: none;
    }

    .status {
      top: 6px;
      right: 7px;
      font-size: 8.5px;
    }
  }
</style>
