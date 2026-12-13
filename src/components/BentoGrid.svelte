<script lang="ts">
  import { bento } from '../lib/content';
  import SectionHeader from './ui/SectionHeader.svelte';
  import BentoFrame from './bento/BentoFrame.svelte';
  import BentoShell from './bento/BentoShell.svelte';
  import BentoNotes from './bento/BentoNotes.svelte';
  import BentoMedia from './bento/BentoMedia.svelte';
  import BentoQuota from './bento/BentoQuota.svelte';
  import BentoClickThrough from './bento/BentoClickThrough.svelte';
</script>

<section class="section bento" id="bento">
  <div class="container bento__inner">
    <SectionHeader eyebrow="03 / EVERYDAY" title="Your desktop, minus the detours." />

    <div class="bento__grid">
      {#each bento as card (card.key)}
        <article class="bento-cell">
          <BentoFrame
            variant={card.key === 'click' ? 'diagram' : 'shell'}
            wash={card.key === 'media'}
          >
            {#snippet children(active)}
              {#if card.key === 'notes'}
                <BentoShell activeTool="notes">
                  <BentoNotes {active} />
                </BentoShell>
              {:else if card.key === 'media'}
                <BentoShell activeTool="media">
                  <BentoMedia {active} />
                </BentoShell>
              {:else if card.key === 'quota'}
                <BentoShell activeTool="ai">
                  <BentoQuota {active} />
                </BentoShell>
              {:else}
                <BentoClickThrough {active} />
              {/if}
            {/snippet}
          </BentoFrame>

          <p class="fcap">
            <b>{card.title}</b>
            <span class="fcap__body">{card.description}</span>
          </p>
        </article>
      {/each}
    </div>
  </div>
</section>

<style>
  .bento__inner {
    display: flex;
    flex-direction: column;
    gap: 40px;
  }

  .bento__grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: clamp(48px, 5vw, 64px) clamp(32px, 4vw, 56px);
  }

  .bento-cell {
    display: flex;
    flex-direction: column;
    gap: 20px;
    min-width: 0;
  }

  /* Section 02 caption voice: bold lead + muted sentence. */
  .fcap {
    width: 100%;
    max-width: 680px;
    margin: 0 auto;
    color: var(--ink-3);
    font-size: clamp(17px, 1.8vw, 21px);
    line-height: 1.5;
    text-align: center;
    text-wrap: balance;
  }

  .fcap b {
    display: block;
    color: var(--ink);
    font-weight: 600;
  }

  .fcap__body {
    display: block;
  }

  @media (max-width: 1023px) {
    .bento__grid {
      grid-template-columns: 1fr;
      max-width: 680px;
      margin-inline: auto;
      gap: 48px;
    }
  }

  @media (max-width: 767px) {
    .bento__inner {
      gap: 32px;
    }

    .bento__grid {
      gap: 40px;
    }

    .bento-cell {
      gap: 16px;
    }

    .fcap {
      font-size: 16px;
    }
  }
</style>
