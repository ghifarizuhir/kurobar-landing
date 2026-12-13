<script lang="ts">
  import { onMount } from 'svelte';
  import { workflow } from '../lib/content';
  import SectionHeader from './ui/SectionHeader.svelte';
  import WorkflowStep from './workflow/WorkflowStep.svelte';
  import WorkflowTrigger from './workflow/WorkflowTrigger.svelte';
  import WorkflowSpeak from './workflow/WorkflowSpeak.svelte';
  import WorkflowContinue from './workflow/WorkflowContinue.svelte';

  let gridEl: HTMLDivElement;
  let live = $state(false);

  onMount(() => {
    if (!gridEl) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        live = entry.isIntersecting;
      },
      { threshold: 0.15 }
    );

    observer.observe(gridEl);
    return () => observer.disconnect();
  });
</script>

<section class="section section--subtle workflow" id="workflow">
  <div class="container workflow__inner">
    <SectionHeader eyebrow="03 / WORKFLOW" title="Three seconds from thought to saved" />

    <div class="workflow__grid" class:is-live={live} bind:this={gridEl}>
      <span class="workflow__track" aria-hidden="true"></span>

      {#each workflow as step (step.key)}
        <WorkflowStep index={step.index} label={step.label} body={step.body} {live}>
          {#if step.key === 'trigger'}
            <WorkflowTrigger active={live} />
          {:else if step.key === 'speak'}
            <WorkflowSpeak active={live} />
          {:else}
            <WorkflowContinue active={live} />
          {/if}
        </WorkflowStep>
      {/each}
    </div>
  </div>
</section>

<style>
  .workflow {
    --ease: cubic-bezier(0.22, 1, 0.36, 1);
    padding-block: 64px;
  }

  .workflow__inner {
    display: flex;
    flex-direction: column;
    gap: 40px;
  }

  .workflow__grid {
    --wf-gap: clamp(24px, 2.6vw, 32px);

    position: relative;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--wf-gap);
  }

  .workflow__track {
    position: absolute;
    top: 16px;
    left: calc((100% - 2 * var(--wf-gap)) / 6);
    right: calc((100% - 2 * var(--wf-gap)) / 6);
    z-index: 0;
    height: 1px;
    background: repeating-linear-gradient(
      90deg,
      var(--border-strong) 0 6px,
      transparent 6px 12px
    );
    transform-origin: left center;
  }

  .workflow__grid.is-live .workflow__track {
    animation: track-draw 1.2s var(--ease) both;
  }

  @keyframes track-draw {
    from {
      transform: scaleX(0);
    }
    to {
      transform: scaleX(1);
    }
  }

  @media (max-width: 899px) {
    .workflow__grid {
      grid-template-columns: 1fr;
      max-width: 560px;
      margin-inline: auto;
      gap: 44px;
    }

    .workflow__track {
      display: none;
    }
  }
</style>
