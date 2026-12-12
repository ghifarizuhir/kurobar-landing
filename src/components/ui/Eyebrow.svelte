<script lang="ts">
  interface Props {
    text: string;
    tone?: 'light' | 'dark';
    tick?: 'blue' | 'green' | 'none';
  }

  let { text, tone = 'light', tick = 'blue' }: Props = $props();
</script>

<p class="eyebrow eyebrow--{tone}">
  {#if tick !== 'none'}
    <span class="eyebrow__tick eyebrow__tick--{tick}" aria-hidden="true"></span>
  {/if}
  <span>{text}</span>
</p>

<style>
  .eyebrow {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;
    color: var(--ink-3);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 1.5px;
    line-height: 1.2;
    text-transform: uppercase;
  }

  .eyebrow--dark {
    color: var(--dark-ink-2);
  }

  .eyebrow__tick {
    display: block;
    flex: none;
    width: 5px;
    height: 5px;
    border-radius: 1px;
  }

  .eyebrow__tick--blue {
    background: var(--accent);
  }

  .eyebrow__tick--green {
    background: var(--green);
  }
</style>
