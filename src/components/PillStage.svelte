<script lang="ts">
  import VectorBot, { type BotState } from './VectorBot.svelte';
  import battery from '../assets/notch/battery.svg';
  import bluetooth from '../assets/notch/bluetooth.svg';
  import iconBell from '../assets/notch/icon-bell.svg';
  import iconClock from '../assets/notch/icon-clock.svg';
  import iconMusic from '../assets/notch/icon-music.svg';
  import iconNotes from '../assets/notch/icon-notes.svg';
  import iconSettings from '../assets/notch/icon-settings.svg';
  import peekAi from '../assets/notch/peek-ai.svg';
  import peekBattery from '../assets/notch/peek-battery.svg';
  import peekBell from '../assets/notch/peek-bell.svg';
  import peekBluetooth from '../assets/notch/peek-bluetooth.svg';
  import peekCaps from '../assets/notch/peek-capslock.svg';
  import pillMascot from '../assets/notch/pill-mascot.svg';
  import volumeIcon from '../assets/notch/volume.svg';

  import {
    PILL_GEOMETRY,
    type IdleVariant,
    type NotchMode,
    type PeekVariant
  } from '../lib/pill';

  export type { IdleVariant, NotchMode, PeekVariant } from '../lib/pill';

  interface Props {
    mode: NotchMode;
    idleVariant: IdleVariant;
    peekVariant: PeekVariant;
    botState: BotState;
    botActive: boolean;
  }

  let { mode, idleVariant, peekVariant, botState, botActive }: Props = $props();

  const PEEKS = {
    battery: {
      icon: peekBattery,
      label: 'Battery Charging',
      value: '84%',
      color: 'var(--green)'
    },
    bluetooth: {
      icon: peekBluetooth,
      label: 'Headphones',
      value: '68%',
      color: 'var(--accent)'
    },
    caps: {
      icon: peekCaps,
      label: 'Caps Lock on',
      value: 'ABC',
      color: 'var(--status-amber)'
    },
    ai: {
      icon: peekAi,
      label: 'Claude Quota',
      value: '86%',
      color: 'var(--status-amber)'
    }
  } as const;

  const VOICE = {
    idle: {
      copy: '“Hey, what’s on my schedule today?”',
      action: 'Hold or Click to Talk',
      dot: 'var(--accent)',
      primary: false
    },
    listening: {
      copy: 'Listening… release or click to send',
      action: 'Release / Send',
      dot: '#ffffff',
      primary: true
    },
    thinking: {
      copy: 'Processing voice…',
      action: 'Cancel',
      dot: '#bf5af2',
      primary: false
    },
    speaking: {
      copy: '“Dentist is at 14:30. Claude quota is at 38%.”',
      action: 'Stop (Barge-in)',
      dot: '',
      primary: false
    },
    proactive: {
      copy: 'Dentist in 15 min — read aloud or snooze?',
      action: 'Speak',
      dot: '',
      primary: true
    }
  } as const;

  const PEEK_STATE_LABELS: Record<PeekVariant, string> = {
    battery: 'BATTERY',
    bluetooth: 'BLUETOOTH',
    caps: 'CAPS LOCK',
    ai: 'AI QUOTA'
  };

  let peek = $derived(PEEKS[peekVariant]);
  let voice = $derived(VOICE[botState]);
  let geometry = $derived(PILL_GEOMETRY[mode]);
  let geometryStyle = $derived(
    `--w:${geometry.width};--h:${geometry.height};--r:${geometry.radius}`
  );
  let stateLabel = $derived(
    mode === 'idle'
      ? idleVariant === 'reminder'
        ? 'IDLE / REMINDER'
        : 'IDLE / AI READY'
      : mode === 'peek'
        ? `PEEK / ${PEEK_STATE_LABELS[peekVariant]}`
        : mode === 'expanded'
          ? `VOICE / ${botState.toUpperCase()}`
          : mode === 'mini'
            ? 'MINI / 96×6'
            : mode === 'media'
              ? 'MEDIA / PLAYING'
              : mode === 'volume'
                ? 'VOLUME / 64%'
                : 'REMINDER / TASK'
  );
</script>

<div class="pill-stage" aria-hidden="true" style={geometryStyle}>
  <span class="pill-stage__label">{stateLabel}</span>

  <div class="notch" data-mode={mode}>
    <div class="layer layer--idle" class:layer--active={mode === 'idle'}>
      <div class="idle">
        <span class="idle__clock">18:59</span>
        {#if idleVariant === 'reminder'}
          <span class="idle__reminder">19:30</span>
        {:else}
          <img class="idle__mascot" src={pillMascot} alt="" width="26" height="20" />
        {/if}
      </div>
    </div>

    <div class="layer layer--media" class:layer--active={mode === 'media'}>
      <div class="media">
        <span class="media__art"></span>
        <span class="eq" aria-hidden="true">
          <span class="eq__bar eq__bar--1"></span>
          <span class="eq__bar eq__bar--2"></span>
          <span class="eq__bar eq__bar--3"></span>
          <span class="eq__bar eq__bar--4"></span>
        </span>
      </div>
    </div>

    <div class="layer layer--volume" class:layer--active={mode === 'volume'}>
      <div class="volume">
        <img class="volume__icon" src={volumeIcon} alt="" width="15" height="15" />
        <span class="volume__slider">
          <span class="volume__track"><span class="volume__fill"></span></span>
        </span>
        <span class="volume__readout">64%</span>
      </div>
    </div>

    <div class="layer layer--peek" class:layer--active={mode === 'peek'}>
      <div class="peek">
        <span class="peek__left">
          <img class="peek__icon" src={peek.icon} alt="" width="16" height="16" />
          <span class="peek__label">{peek.label}</span>
        </span>
        <span class="peek__value" style:color={peek.color}>{peek.value}</span>
      </div>
    </div>

    <div class="layer layer--task" class:layer--active={mode === 'task'}>
      <div class="task">
        <span class="task__left">
          <span class="task__badge">
            <img src={peekBell} alt="" width="16" height="16" />
          </span>
          <span class="task__texts">
            <span class="task__title">Dentist appointment</span>
            <span class="task__subtitle">Reminder · 14:30</span>
          </span>
        </span>
        <span class="task__actions">
          <span class="task__btn task__btn--secondary">+10 min</span>
          <span class="task__btn task__btn--primary">OK</span>
        </span>
      </div>
    </div>

    <div class="layer layer--expanded" class:layer--active={mode === 'expanded'}>
      <div class="expanded">
        <div class="expanded__header">
          <span class="expanded__clock">19:06 · Fri 11 Dec</span>
          <span class="expanded__tools">
            <span class="expanded__tool"><img src={iconMusic} alt="" width="32" height="32" /></span>
            <span class="expanded__tool"><img src={iconNotes} alt="" width="32" height="32" /></span>
            <span class="expanded__tool"><img src={iconBell} alt="" width="32" height="32" /></span>
            <span class="expanded__tool"><img src={iconClock} alt="" width="32" height="32" /></span>
            <span class="expanded__tool"><img src={iconSettings} alt="" width="32" height="32" /></span>
          </span>
        </div>

        <div class="expanded__voice">
          <span class="expanded__bot">
            <VectorBot {botState} active={botActive} />
          </span>
          <div class="expanded__controls">
            <p class="expanded__transcript">{voice.copy}</p>
            <span class="voice-pill" class:voice-pill--primary={voice.primary}>
              {#if voice.dot}
                <span class="voice-pill__dot" style:background={voice.dot}></span>
              {/if}
              {voice.action}
            </span>
          </div>
        </div>

        <div class="expanded__footer">
          <span class="expanded__devices">
            <span class="expanded__chip">
              <img src={battery} alt="" width="25" height="12" />
              84%
            </span>
            <span class="expanded__chip">
              <img src={bluetooth} alt="" width="14" height="14" />
              Headphones · 68%
            </span>
          </span>
          <span class="expanded__volume">
            <img src={volumeIcon} alt="" width="15" height="15" />
            <span class="expanded__slider">
              <span class="expanded__slider-fill"></span>
            </span>
          </span>
        </div>
      </div>
    </div>
  </div>

  <div class="measure">
    <span class="measure__value">{geometry.width}</span>
    <span class="measure__line"></span>
    <span class="measure__side">H {geometry.height} · R {geometry.radius} · GAP {geometry.gap}</span>
  </div>
</div>

<style>
  .pill-stage {
    --ease: cubic-bezier(0.22, 1, 0.36, 1);
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    pointer-events: none;
    user-select: none;
  }

  .pill-stage__label {
    margin-bottom: 8px;
    color: #64748b;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 500;
    letter-spacing: 1.2px;
    line-height: 1;
    text-transform: uppercase;
  }

  .notch {
    position: relative;
    width: calc(var(--w) * var(--px));
    height: calc(var(--h) * var(--px));
    overflow: hidden;
    border-radius: calc(var(--r) * var(--px));
    background: #000;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
    contain: layout paint;
    text-align: left;
    pointer-events: none;
    user-select: none;
    transition:
      width 240ms var(--ease),
      height 240ms var(--ease),
      border-radius 240ms var(--ease);
  }

  .notch[data-mode='mini'] {
    border-radius: 0 0 calc(4 * var(--px)) calc(4 * var(--px));
    box-shadow:
      inset 1px 0 0 rgba(255, 255, 255, 0.12),
      inset -1px 0 0 rgba(255, 255, 255, 0.12),
      inset 0 -1px 0 rgba(255, 255, 255, 0.12);
  }

  .measure {
    position: relative;
    width: calc(var(--w) * var(--px));
    height: 20px;
    margin-top: 22px;
  }

  .measure__line {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: rgba(255, 255, 255, 0.18);
  }

  .measure__line::before,
  .measure__line::after {
    content: '';
    position: absolute;
    top: -4px;
    width: 1px;
    height: 8px;
    background: rgba(255, 255, 255, 0.18);
  }

  .measure__line::before {
    left: 0;
  }

  .measure__line::after {
    right: 0;
  }

  .measure__value {
    position: absolute;
    top: -18px;
    left: 50%;
    color: #8fa1b3;
    font-family: var(--font-mono);
    font-size: 10px;
    font-weight: 500;
    letter-spacing: 0.8px;
    line-height: 1;
    transform: translateX(-50%);
  }

  .measure__side {
    position: absolute;
    top: -3px;
    left: calc(100% + 12px);
    color: #64748b;
    font-family: var(--font-mono);
    font-size: 9px;
    font-weight: 500;
    letter-spacing: 0.8px;
    line-height: 1;
    white-space: nowrap;
  }

  @media (max-width: 640px) {
    .pill-stage__label {
      font-size: 8px;
      letter-spacing: 1px;
    }

    .measure__side {
      display: none;
    }
  }

  .layer {
    position: absolute;
    top: 0;
    left: 50%;
    opacity: 0;
    transform: translateX(-50%) translateY(calc(-6 * var(--px)));
    transition:
      opacity 180ms ease,
      transform 180ms var(--ease);
    pointer-events: none;
  }

  .layer--active {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }

  .layer--idle {
    width: calc(150 * var(--px));
    height: calc(30 * var(--px));
    transition-duration: 140ms;
  }

  .layer--media {
    width: calc(220 * var(--px));
    height: calc(32 * var(--px));
  }

  .layer--volume {
    width: calc(250 * var(--px));
    height: calc(34 * var(--px));
  }

  .layer--peek {
    width: calc(320 * var(--px));
    height: calc(38 * var(--px));
  }

  .layer--task {
    width: calc(420 * var(--px));
    height: calc(60 * var(--px));
  }

  .layer--expanded {
    width: calc(520 * var(--px));
    height: calc(265 * var(--px));
    transition-duration: 160ms;
  }

  .idle {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    height: 100%;
    padding: 0 calc(14 * var(--px));
  }

  .idle__clock {
    color: rgba(255, 255, 255, 0.65);
    font-family: 'Inter', var(--font-sans);
    font-size: calc(11 * var(--px));
    font-weight: 600;
    line-height: calc(14 * var(--px));
    white-space: nowrap;
  }

  .idle__reminder {
    color: var(--status-amber);
    font-family: 'Inter', var(--font-sans);
    font-size: calc(11 * var(--px));
    font-weight: 600;
    line-height: calc(14 * var(--px));
    white-space: nowrap;
  }

  .idle__mascot {
    display: block;
    width: calc(26 * var(--px));
    height: calc(20 * var(--px));
  }

  .media {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    height: 100%;
    padding: 0 calc(12 * var(--px)) 0 calc(9 * var(--px));
  }

  .media__art {
    display: block;
    width: calc(20 * var(--px));
    height: calc(20 * var(--px));
    border-radius: calc(5 * var(--px));
    background:
      radial-gradient(80% 80% at 20% 20%, rgba(255, 255, 255, 0.32), transparent 62%),
      linear-gradient(135deg, #5b4bff 0%, #1db6ff 100%);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
  }

  .eq {
    display: inline-flex;
    align-items: flex-end;
    justify-content: center;
    gap: calc(2 * var(--px));
    width: calc(18 * var(--px));
    height: calc(14 * var(--px));
    flex-shrink: 0;
  }

  .eq__bar {
    width: calc(3 * var(--px));
    height: calc(4 * var(--px));
    border-radius: calc(1.5 * var(--px));
    background: rgba(255, 255, 255, 0.92);
    transform-origin: bottom;
    animation: eq-bounce 0.72s ease-in-out infinite alternate;
  }

  .eq__bar--1 {
    animation-duration: 0.72s;
  }

  .eq__bar--2 {
    animation-duration: 0.56s;
    animation-delay: 0.12s;
  }

  .eq__bar--3 {
    animation-duration: 0.64s;
    animation-delay: 0.24s;
  }

  .eq__bar--4 {
    animation-duration: 0.52s;
    animation-delay: 0.08s;
  }

  @keyframes eq-bounce {
    0% {
      height: calc(4 * var(--px));
    }

    100% {
      height: calc(13 * var(--px));
    }
  }

  .volume {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: calc(10 * var(--px));
    width: 100%;
    height: 100%;
    padding: 0 calc(16 * var(--px));
  }

  .volume__icon {
    display: block;
    width: calc(15 * var(--px));
    height: calc(15 * var(--px));
    flex-shrink: 0;
  }

  .volume__slider {
    display: flex;
    align-items: center;
    width: calc(140 * var(--px));
    height: calc(16 * var(--px));
    flex-shrink: 0;
  }

  .volume__track {
    position: relative;
    width: 100%;
    height: calc(4 * var(--px));
    overflow: hidden;
    border-radius: calc(2 * var(--px));
    background: rgba(255, 255, 255, 0.22);
  }

  .volume__fill {
    position: absolute;
    inset: 0 auto 0 0;
    width: 64%;
    border-radius: inherit;
    background: #fff;
  }

  .volume__readout {
    color: #fff;
    font-family: 'Inter', var(--font-sans);
    font-size: calc(12 * var(--px));
    font-weight: 600;
    line-height: calc(14 * var(--px));
    white-space: nowrap;
  }

  .peek {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: calc(10 * var(--px));
    width: 100%;
    height: 100%;
    padding: 0 calc(16 * var(--px));
  }

  .peek__left {
    display: flex;
    align-items: center;
    gap: calc(8 * var(--px));
    min-width: 0;
  }

  .peek__icon {
    display: block;
    width: calc(16 * var(--px));
    height: calc(16 * var(--px));
    flex-shrink: 0;
  }

  .peek__label {
    max-width: calc(170 * var(--px));
    overflow: hidden;
    color: #fff;
    font-family: 'Inter', var(--font-sans);
    font-size: calc(13 * var(--px));
    font-weight: 600;
    line-height: calc(17 * var(--px));
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .peek__value {
    flex-shrink: 0;
    font-family: 'Inter', var(--font-sans);
    font-size: calc(13 * var(--px));
    font-weight: 600;
    line-height: calc(17 * var(--px));
    white-space: nowrap;
  }

  .task {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: calc(10 * var(--px));
    width: 100%;
    height: 100%;
    padding: 0 calc(12 * var(--px));
  }

  .task__left {
    display: flex;
    align-items: center;
    gap: calc(11 * var(--px));
    min-width: 0;
  }

  .task__badge {
    display: flex;
    align-items: center;
    justify-content: center;
    width: calc(34 * var(--px));
    height: calc(34 * var(--px));
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--status-amber);
  }

  .task__badge img {
    display: block;
    width: calc(16 * var(--px));
    height: calc(16 * var(--px));
  }

  .task__texts {
    display: flex;
    flex-direction: column;
    gap: calc(2 * var(--px));
    min-width: 0;
  }

  .task__title {
    overflow: hidden;
    color: #fff;
    font-family: 'Inter', var(--font-sans);
    font-size: calc(13 * var(--px));
    font-weight: 600;
    line-height: calc(16 * var(--px));
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .task__subtitle {
    color: rgba(255, 255, 255, 0.65);
    font-family: 'Inter', var(--font-sans);
    font-size: calc(11 * var(--px));
    font-weight: 600;
    line-height: calc(15 * var(--px));
    white-space: nowrap;
  }

  .task__actions {
    display: flex;
    align-items: center;
    gap: calc(6 * var(--px));
    flex-shrink: 0;
  }

  .task__btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    height: calc(26 * var(--px));
    padding: 0 calc(12 * var(--px));
    border-radius: calc(13 * var(--px));
    color: #fff;
    font-family: 'Inter', var(--font-sans);
    font-size: calc(12 * var(--px));
    font-weight: 600;
    white-space: nowrap;
  }

  .task__btn--secondary {
    background: rgba(255, 255, 255, 0.18);
  }

  .task__btn--primary {
    background: var(--accent);
  }

  .expanded {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    width: 100%;
    height: 100%;
    padding: calc(14 * var(--px)) calc(20 * var(--px)) calc(18 * var(--px));
  }

  .expanded__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: calc(32 * var(--px));
  }

  .expanded__clock {
    color: rgba(255, 255, 255, 0.65);
    font-family: 'Inter', var(--font-sans);
    font-size: calc(11 * var(--px));
    font-weight: 600;
    line-height: calc(14 * var(--px));
    white-space: nowrap;
  }

  .expanded__tools {
    display: flex;
    align-items: center;
    gap: calc(4 * var(--px));
  }

  .expanded__tool {
    display: grid;
    place-items: center;
    width: calc(32 * var(--px));
    height: calc(32 * var(--px));
    border-radius: calc(22 * var(--px));
  }

  .expanded__tool img {
    display: block;
    width: calc(32 * var(--px));
    height: calc(32 * var(--px));
  }

  .expanded__voice {
    display: flex;
    align-items: center;
    gap: calc(20 * var(--px));
    height: calc(140 * var(--px));
    padding: 0 calc(8 * var(--px));
  }

  .expanded__bot {
    display: block;
    width: calc(84 * var(--px));
    height: calc(84 * var(--px));
    flex: 0 0 auto;
  }

  .expanded__bot :global(svg) {
    display: block;
    width: 100%;
    height: 100%;
  }

  .expanded__controls {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: calc(10 * var(--px));
    width: calc(360 * var(--px));
    min-width: 0;
    min-height: calc(55 * var(--px));
  }

  .expanded__transcript {
    display: -webkit-box;
    overflow: hidden;
    color: #fff;
    font-family: 'Inter', var(--font-sans);
    font-size: calc(14 * var(--px));
    font-weight: 600;
    line-height: 1.3;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
  }

  .voice-pill {
    display: inline-flex;
    align-items: center;
    gap: calc(8 * var(--px));
    align-self: flex-start;
    height: calc(30 * var(--px));
    padding: 0 calc(12 * var(--px));
    border: 1px solid rgba(255, 255, 255, 0.18);
    border-radius: calc(15 * var(--px));
    background: rgba(255, 255, 255, 0.12);
    color: #fff;
    font-family: 'Inter', var(--font-sans);
    font-size: calc(12 * var(--px));
    font-weight: 600;
    line-height: calc(14 * var(--px));
    white-space: nowrap;
  }

  .voice-pill--primary {
    border-color: var(--accent);
    background: var(--accent);
  }

  .voice-pill__dot {
    width: calc(8 * var(--px));
    height: calc(8 * var(--px));
    flex-shrink: 0;
    border-radius: 50%;
  }

  .expanded__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: calc(37 * var(--px));
    padding-top: calc(8 * var(--px));
    border-top: 1px solid rgba(255, 255, 255, 0.1);
  }

  .expanded__devices {
    display: flex;
    align-items: center;
    gap: calc(14 * var(--px));
  }

  .expanded__chip {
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

  .expanded__chip img {
    display: block;
  }

  .expanded__volume {
    display: flex;
    align-items: center;
    gap: calc(6 * var(--px));
    height: calc(24 * var(--px));
  }

  .expanded__volume > img {
    display: block;
    width: calc(15 * var(--px));
    height: calc(15 * var(--px));
  }

  .expanded__slider {
    display: flex;
    align-items: center;
    width: calc(84 * var(--px));
    height: calc(16 * var(--px));
  }

  .expanded__slider-fill {
    display: block;
    width: 64%;
    height: calc(4 * var(--px));
    border-radius: calc(2 * var(--px));
    background: #fff;
  }

</style>
