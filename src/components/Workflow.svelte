<script lang="ts">
  import { workflow } from '../lib/content';
  import SectionHeader from './ui/SectionHeader.svelte';
</script>

<section class="section section--subtle workflow" id="workflow">
  <div class="container workflow__inner">
    <SectionHeader eyebrow="04 / WORKFLOW" title="Three seconds from thought to saved" />

    <div class="workflow__grid">
      {#each workflow as step (step.tag)}
        <article class="step-card hover-lift">
          <div class="step-card__media">
            <img
              src={step.image}
              alt={step.alt}
              width={step.width}
              height={step.height}
              loading="lazy"
            />
          </div>
          <p class="step-card__tag">{step.tag}</p>
          <p class="step-card__body">{step.body}</p>
        </article>
      {/each}
    </div>
  </div>
</section>

<style>
  .workflow {
    padding-block: 56px;
  }

  .workflow__inner {
    display: flex;
    flex-direction: column;
    gap: 28px;
  }

  .workflow__grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }

  .step-card {
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-height: 266px;
    padding: 24px;
    border: 1px solid var(--border);
    border-radius: var(--r-card);
    background: var(--bg);
  }

  .step-card__media {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .step-card__media img {
    width: 100%;
    height: auto;
    aspect-ratio: 339 / 120;
    object-fit: contain;
  }

  .step-card__tag {
    margin-top: 4px;
    color: var(--ink);
    font-size: 13px;
    font-weight: 700;
    line-height: 1.4;
  }

  .step-card__body {
    color: var(--ink-3);
    font-size: 13px;
    line-height: 1.6;
  }

  @media (max-width: 1023px) {
    .workflow__grid {
      grid-template-columns: 1fr;
    }
  }
</style>
