<script lang="ts">
  import { architecture } from '../lib/content';
  import Eyebrow from './ui/Eyebrow.svelte';
</script>

<section class="section architecture" id="specs">
  <div class="container architecture__grid">
    <div class="architecture__narrative">
      <Eyebrow text={architecture.eyebrow} />
      <h2 class="architecture__title">{architecture.title}</h2>
      <p class="architecture__description">{architecture.description}</p>
      <div class="architecture__divider" aria-hidden="true"></div>
      <p class="architecture__stack-label">{architecture.stackLabel}</p>
      <ul class="architecture__chips" aria-label="Native stack">
        {#each architecture.chips as chip (chip)}
          <li class="architecture__chip">{chip}</li>
        {/each}
      </ul>
    </div>

    <div class="spec-panel">
      <div class="spec-panel__header">
        <span class="spec-panel__label">
          <span class="spec-panel__tick" aria-hidden="true"></span>
          {architecture.specLabel}
        </span>
        <span class="spec-panel__platform">
          <span class="spec-panel__dot" aria-hidden="true"></span>
          {architecture.platformLabel}
        </span>
      </div>

      {#each architecture.rows as row (row.index)}
        <div class="spec-row">
          <span class="spec-row__left">
            <span class="spec-row__index">{row.index}</span>
            <span class="spec-row__key">{row.key}</span>
          </span>
          <span class="spec-row__value">{row.value}</span>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .architecture {
    padding-block: 64px;
  }

  .architecture__grid {
    display: grid;
    grid-template-columns: 420px minmax(0, 712px);
    gap: 64px;
    align-items: center;
  }

  .architecture__narrative {
    display: flex;
    flex-direction: column;
    gap: 14px;
    max-width: 420px;
  }

  .architecture__title {
    color: var(--ink);
    font-size: 26px;
    font-weight: 700;
    letter-spacing: -0.5px;
    line-height: 1.2;
  }

  .architecture__description {
    color: var(--ink-3);
    font-size: 14px;
    line-height: 22px;
  }

  .architecture__divider {
    width: 100%;
    height: 1px;
    background: var(--border);
  }

  .architecture__stack-label {
    color: var(--ink-3);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 1.5px;
    line-height: 1.2;
  }

  .architecture__chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .architecture__chip {
    display: inline-flex;
    align-items: center;
    height: 26px;
    padding: 0 12px;
    border: 1px solid var(--border);
    border-radius: var(--r-pill);
    background: var(--bg-subtle);
    color: #334155;
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.8px;
  }

  .spec-panel {
    width: 100%;
    min-height: 252px;
    overflow: hidden;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: var(--r-card);
    background: var(--dark);
    box-shadow: 0 18px 40px rgba(15, 23, 42, 0.1);
  }

  .spec-panel__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 48px;
    padding: 0 24px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }

  .spec-panel__label,
  .spec-panel__platform {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: #8fa1b3;
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 1.2px;
  }

  .spec-panel__tick {
    width: 5px;
    height: 5px;
    border-radius: 1px;
    background: var(--accent);
  }

  .spec-panel__dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--green);
  }

  .spec-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    min-height: 51px;
    padding: 12px 24px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  }

  .spec-row:last-child {
    border-bottom: 0;
  }

  .spec-row__left {
    display: inline-flex;
    align-items: center;
    gap: 14px;
    min-width: 0;
  }

  .spec-row__index {
    color: var(--accent);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    line-height: 1.2;
  }

  .spec-row__key {
    color: #a3b3c2;
    font-size: 13px;
    font-weight: 500;
    line-height: 1.4;
  }

  .spec-row__value {
    color: #e6edf3;
    font-family: var(--font-mono);
    font-size: 12px;
    font-weight: 500;
    line-height: 1.4;
    text-align: right;
  }

  @media (max-width: 1279px) {
    .architecture__grid {
      grid-template-columns: minmax(0, 420px) minmax(0, 1fr);
      gap: 40px;
    }
  }

  @media (max-width: 1023px) {
    .architecture__grid {
      grid-template-columns: 1fr;
    }
  }
</style>
