<script lang="ts">
  import Eyebrow from './Eyebrow.svelte';

  interface Props {
    eyebrow: string;
    title: string;
    align?: 'left' | 'center';
    tone?: 'light' | 'dark';
  }

  let { eyebrow, title, align = 'left', tone = 'light' }: Props = $props();
</script>

<div class="section-header section-header--{align} section-header--{tone}">
  <Eyebrow text={eyebrow} {tone} />
  <h2 class="section-title">{title}</h2>
</div>

<style>
  .section-header {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .section-header--center {
    align-items: center;
    text-align: center;
  }

  .section-title {
    color: var(--ink);
    font-size: var(--text-h2);
    font-weight: 700;
    letter-spacing: -0.5px;
    line-height: 1.2;
  }

  .section-header--dark .section-title {
    color: var(--dark-ink);
  }
</style>
