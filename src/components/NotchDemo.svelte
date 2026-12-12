<script lang="ts">
  import { onMount } from 'svelte';
  import { notch } from '../lib/content';
  import battery from '../assets/notch/battery.svg';
  import bluetooth from '../assets/notch/bluetooth.svg';
  import expandedMascot from '../assets/notch/expanded-mascot.svg';
  import iconBell from '../assets/notch/icon-bell.svg';
  import iconClock from '../assets/notch/icon-clock.svg';
  import iconMusic from '../assets/notch/icon-music.svg';
  import iconNotes from '../assets/notch/icon-notes.svg';
  import iconSettings from '../assets/notch/icon-settings.svg';
  import pillMascot from '../assets/notch/pill-mascot.svg';
  import volume from '../assets/notch/volume.svg';

  type Mode = 'expanded' | 'pill' | 'mini';

  const steps: Array<{ mode: Mode; hold: number }> = [
    { mode: 'pill', hold: 2865 },
    { mode: 'mini', hold: 1465 },
    { mode: 'pill', hold: 1120 },
    { mode: 'expanded', hold: 820 }
  ];

  const toolbar = [
    { src: iconMusic, label: 'Music' },
    { src: iconNotes, label: 'Notes' },
    { src: iconBell, label: 'Reminders' },
    { src: iconClock, label: 'Focus' },
    { src: iconSettings, label: 'Settings' }
  ];

  let mode = $state<Mode>('expanded');
  let duration = $state(265);
  let root: HTMLElement;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let step = 0;
  let inView = true;
  let reduced = false;

  function clearTimer() {
    if (timer !== null) {
      clearTimeout(timer);
      timer = null;
    }
  }

  function schedule() {
    clearTimer();
    if (reduced || !inView || document.hidden) return;

    const next = steps[step];
    timer = setTimeout(() => {
      duration = mode === 'expanded' || next.mode === 'expanded' ? 265 : 220;
      mode = next.mode;
      step = (step + 1) % steps.length;
      schedule();
    }, next.hold);
  }

  onMount(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    reduced = motion.matches;

    const onMotionChange = () => {
      reduced = motion.matches;
      if (reduced) {
        clearTimer();
        mode = 'expanded';
        step = 0;
      } else {
        schedule();
      }
    };

    const onVisibilityChange = () => schedule();

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        schedule();
      },
      { threshold: 0.1 }
    );

    observer.observe(root);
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

<div class="notch-slot" bind:this={root} aria-hidden="true">
  <div class="notch" data-mode={mode} style={`--dur: ${duration}ms`}>
    <div class="notch__expanded">
      <div class="notch__header">
        <span class="notch__clock">{notch.clock}</span>
        <div class="notch__toolbar">
          {#each toolbar as item (item.label)}
            <span class="notch__tool">
              <img src={item.src} alt="" width="32" height="32" />
            </span>
          {/each}
        </div>
      </div>

      <div class="notch__voice">
        <img class="notch__mascot" src={expandedMascot} alt="" width="84" height="84" />
        <div class="notch__controls">
          <p class="notch__transcript">{notch.transcript}</p>
          <span class="notch__record">
            <span class="notch__record-dot"></span>
            {notch.record}
          </span>
        </div>
      </div>

      <div class="notch__footer">
        <div class="notch__devices">
          <span class="notch__chip">
            <img class="notch__battery" src={battery} alt="" width="25" height="12" />
            {notch.battery}
          </span>
          <span class="notch__chip">
            <img class="notch__bluetooth" src={bluetooth} alt="" width="14" height="14" />
            {notch.device}
          </span>
        </div>
        <div class="notch__volume">
          <img src={volume} alt="" width="15" height="15" />
          <span class="notch__slider"><span class="notch__slider-fill"></span></span>
        </div>
      </div>
    </div>

    <div class="notch__pill">
      <span class="notch__pill-clock">{notch.pillClock}</span>
      <img class="notch__pill-mascot" src={pillMascot} alt="" width="26" height="20" />
    </div>
  </div>
</div>

<style>
  .notch-slot {
    position: absolute;
    top: calc(13.5 * var(--px));
    left: calc(300 * var(--px));
    width: calc(520 * var(--px));
    height: calc(265 * var(--px));
    pointer-events: none;
  }

  .notch {
    --ease: cubic-bezier(0.22, 1, 0.36, 1);
    position: absolute;
    top: calc(6 * var(--px));
    left: 50%;
    width: calc(520 * var(--px));
    height: calc(265 * var(--px));
    overflow: hidden;
    transform: translateX(-50%);
    border-radius: calc(32 * var(--px));
    background: #000;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
    text-align: left;
    contain: layout paint;
    pointer-events: none;
    user-select: none;
    transition:
      top 200ms var(--ease),
      width var(--dur, 265ms) var(--ease),
      height var(--dur, 265ms) var(--ease),
      border-radius var(--dur, 265ms) var(--ease);
  }

  .notch[data-mode='pill'] {
    width: calc(150 * var(--px));
    height: calc(30 * var(--px));
    border-radius: calc(15 * var(--px));
  }

  .notch[data-mode='mini'] {
    top: 0;
    width: calc(96 * var(--px));
    height: calc(6 * var(--px));
    border-radius: 0 0 calc(4 * var(--px)) calc(4 * var(--px));
    box-shadow:
      inset 1px 0 0 rgba(255, 255, 255, 0.12),
      inset -1px 0 0 rgba(255, 255, 255, 0.12),
      inset 0 -1px 0 rgba(255, 255, 255, 0.12);
  }

  .notch__expanded {
    position: absolute;
    top: 0;
    left: 50%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: calc(520 * var(--px));
    height: calc(265 * var(--px));
    padding: calc(14 * var(--px)) calc(20 * var(--px)) calc(18 * var(--px));
    transform: translateX(-50%);
    opacity: 0;
    transition: opacity 120ms ease;
  }

  .notch[data-mode='expanded'] .notch__expanded {
    opacity: 1;
    transition-duration: 180ms;
    transition-delay: 70ms;
  }

  .notch__pill {
    position: absolute;
    top: 0;
    left: 50%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: calc(150 * var(--px));
    height: calc(30 * var(--px));
    padding: 0 calc(14 * var(--px));
    transform: translateX(-50%);
    opacity: 0;
    transition: opacity 120ms ease;
  }

  .notch[data-mode='pill'] .notch__pill {
    opacity: 1;
    transition-duration: 140ms;
    transition-delay: 60ms;
  }

  .notch__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: calc(32 * var(--px));
  }

  .notch__clock,
  .notch__pill-clock {
    color: rgba(255, 255, 255, 0.65);
    font-family: 'Inter', var(--font-sans);
    font-size: calc(11 * var(--px));
    font-weight: 600;
    line-height: calc(14 * var(--px));
    letter-spacing: 0;
    white-space: nowrap;
  }

  .notch__toolbar {
    display: flex;
    align-items: center;
    gap: calc(4 * var(--px));
    height: calc(32 * var(--px));
  }

  .notch__tool {
    display: grid;
    place-items: center;
    width: calc(32 * var(--px));
    height: calc(32 * var(--px));
    border-radius: calc(22 * var(--px));
  }

  .notch__tool img {
    display: block;
    width: calc(32 * var(--px));
    height: calc(32 * var(--px));
  }

  .notch__voice {
    display: flex;
    align-items: center;
    gap: calc(20 * var(--px));
    height: calc(140 * var(--px));
    padding: 0 calc(8 * var(--px));
  }

  .notch__mascot {
    display: block;
    flex: 0 0 auto;
    width: calc(84 * var(--px));
    height: calc(84 * var(--px));
    animation: mascot-float 3.4s ease-in-out infinite;
  }

  .notch__controls {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: calc(8 * var(--px));
    width: calc(360 * var(--px));
    height: calc(55 * var(--px));
  }

  .notch__transcript {
    overflow: hidden;
    color: #fff;
    font-family: 'Inter', var(--font-sans);
    font-size: calc(14 * var(--px));
    font-weight: 600;
    line-height: calc(17 * var(--px));
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .notch__record {
    display: flex;
    align-items: center;
    gap: calc(8 * var(--px));
    width: calc(136 * var(--px));
    height: calc(30 * var(--px));
    padding: 0 calc(14 * var(--px));
    border-radius: calc(15 * var(--px));
    background: #0a84ff;
    color: #fff;
    font-family: 'Inter', var(--font-sans);
    font-size: calc(12 * var(--px));
    font-weight: 600;
    line-height: calc(14 * var(--px));
    white-space: nowrap;
  }

  .notch__record-dot {
    width: calc(8 * var(--px));
    height: calc(8 * var(--px));
    flex: 0 0 auto;
    border-radius: 50%;
    background: #fff;
    animation: record-pulse 1.6s ease-in-out infinite;
  }

  .notch__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: calc(37 * var(--px));
    padding-top: calc(8 * var(--px));
    border-top: 1px solid rgba(255, 255, 255, 0.1);
  }

  .notch__devices {
    display: flex;
    align-items: center;
    gap: calc(14 * var(--px));
  }

  .notch__chip {
    display: inline-flex;
    align-items: center;
    gap: calc(6 * var(--px));
    height: calc(20 * var(--px));
    color: rgba(255, 255, 255, 0.65);
    font-family: 'Inter', var(--font-sans);
    font-size: calc(11 * var(--px));
    font-weight: 600;
    line-height: calc(14 * var(--px));
    white-space: nowrap;
  }

  .notch__chip img {
    display: block;
  }

  .notch__battery {
    width: calc(25 * var(--px));
    height: calc(12 * var(--px));
  }

  .notch__bluetooth {
    width: calc(14 * var(--px));
    height: calc(14 * var(--px));
  }

  .notch__volume {
    display: flex;
    align-items: center;
    gap: calc(6 * var(--px));
    height: calc(24 * var(--px));
  }

  .notch__volume > img {
    display: block;
    width: calc(15 * var(--px));
    height: calc(15 * var(--px));
  }

  .notch__slider {
    display: flex;
    align-items: center;
    width: calc(84 * var(--px));
    height: calc(16 * var(--px));
  }

  .notch__slider-fill {
    display: block;
    width: 100%;
    height: calc(4 * var(--px));
    border-radius: calc(2 * var(--px));
    background: #fff;
  }

  .notch__pill-clock {
    color: #fff;
  }

  .notch__pill-mascot {
    display: block;
    width: calc(26 * var(--px));
    height: calc(20 * var(--px));
  }

  @keyframes mascot-float {
    0%,
    100% {
      transform: translateY(0);
    }

    50% {
      transform: translateY(calc(-1.5 * var(--px)));
    }
  }

  @keyframes record-pulse {
    0%,
    100% {
      opacity: 1;
      transform: scale(1);
    }

    50% {
      opacity: 0.75;
      transform: scale(1.25);
    }
  }
</style>
