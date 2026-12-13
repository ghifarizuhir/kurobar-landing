<script lang="ts">
  import AiUsagePanel from '../../../../app/src/components/AiUsagePanel.svelte';

  interface Props {
    active?: boolean;
  }

  let { active = false }: Props = $props();

  const TARGET = 38;
  let percent = $state(TARGET);

  $effect(() => {
    if (!active) return;

    percent = 0;
    const started = performance.now();

    const timer = setInterval(() => {
      const t = Math.min(1, (performance.now() - started) / 1100);
      const eased = 1 - Math.pow(1 - t, 3);
      percent = Math.round(TARGET * eased);
      if (t >= 1) clearInterval(timer);
    }, 40);

    return () => clearInterval(timer);
  });

  let tools = $derived([
    {
      id: 'claude',
      name: 'Claude Code',
      short_mark: 'C',
      used_percent: percent,
      reset_label: '2h 12m',
      working: true,
      level: 'ample'
    },
    {
      id: 'openrouter',
      name: 'OpenRouter',
      short_mark: 'O',
      used_percent: 52,
      reset_label: '5h 40m',
      working: true,
      level: 'watch'
    },
    {
      id: 'gemini',
      name: 'Gemini',
      short_mark: 'G',
      used_percent: 24,
      reset_label: '1d 3h',
      working: false,
      level: 'ample'
    }
  ]);
</script>

<div class="quota-live">
  <AiUsagePanel {tools} />
</div>

<style>
  .quota-live {
    display: flex;
    align-items: center;
    height: 100%;
    width: 100%;
  }
</style>
