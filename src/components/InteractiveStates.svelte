<script lang="ts">
  import { states } from '../lib/content';
  import SectionHeader from './ui/SectionHeader.svelte';
</script>

<section class="section section--subtle states" id="features">
  <div class="container states__inner">
    <SectionHeader eyebrow="02 / INTERACTIVE STATES" title="One pill, five ambient modes" />

    <div class="states__grid">
      {#each states as card (card.title)}
        <article class="state-card hover-lift">
          <div class="state-card__media">
            <img
              src={card.image}
              alt={card.alt}
              width={card.width}
              height={card.height}
              loading="lazy"
            />
          </div>
          <h3 class="state-card__title">{card.title}</h3>
          <p class="state-card__description">{card.description}</p>
        </article>
      {/each}
    </div>
  </div>
</section>

<style>
  .states {
    padding-block: 64px;
  }

  .states__inner {
    display: flex;
    flex-direction: column;
    gap: 28px;
  }

  .states__grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }

  .state-card {
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-height: 272px;
    padding: 24px;
    border: 1px solid var(--border);
    border-radius: var(--r-card);
    background: var(--bg);
  }

  .state-card__media {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .state-card__media img {
    width: 100%;
    height: auto;
    aspect-ratio: 339 / 126;
    object-fit: contain;
  }

  .state-card__title {
    margin-top: 4px;
    color: var(--ink);
    font-size: 17px;
    font-weight: 700;
    letter-spacing: -0.2px;
    line-height: 1.3;
  }

  .state-card__description {
    color: var(--ink-3);
    font-size: 13px;
    line-height: 1.6;
  }

  @media (max-width: 1023px) {
    .states__grid {
      grid-template-columns: 1fr;
    }
  }
</style>
