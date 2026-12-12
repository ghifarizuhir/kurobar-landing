<script lang="ts">
  import { bento } from '../lib/content';
  import SectionHeader from './ui/SectionHeader.svelte';
</script>

<section class="section bento">
  <div class="container bento__inner">
    <SectionHeader eyebrow="03 / PRODUCTIVITY BENTO" title="Voice-first capture, zero clutter" />

    <div class="bento__grid">
      {#each bento as card, index (card.title)}
        <article class="bento-card hover-lift">
          <h3 class="bento-card__title">{card.title}</h3>
          <p class="bento-card__description">{card.description}</p>
          <div class="bento-card__media" class:bento-card__media--click={index === 3}>
            <img
              src={card.image}
              alt={card.alt}
              width={card.width}
              height={card.height}
              loading="lazy"
            />
          </div>
        </article>
      {/each}
    </div>
  </div>
</section>

<style>
  .bento {
    padding-block: 64px;
  }

  .bento__inner {
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  .bento__grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 24px;
  }

  .bento-card {
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-height: 396px;
    padding: 24px;
    border: 1px solid var(--border);
    border-radius: var(--r-card);
    background: var(--bg);
  }

  .bento-card__title {
    color: var(--ink);
    font-size: 18px;
    font-weight: 700;
    letter-spacing: -0.2px;
    line-height: 1.3;
  }

  .bento-card__description {
    color: var(--ink-3);
    font-size: 13px;
    line-height: 1.6;
  }

  .bento-card__media {
    margin-top: auto;
  }

  .bento-card__media img {
    width: 100%;
    height: auto;
    aspect-ratio: 538 / 287;
    object-fit: contain;
  }

  .bento-card__media--click img {
    aspect-ratio: 538 / 271;
  }

  @media (max-width: 1023px) {
    .bento__grid {
      grid-template-columns: 1fr;
    }
  }
</style>
