<script lang="ts">
  import NotesPanel from '../../../../app/src/components/NotesPanel.svelte';

  interface Props {
    active?: boolean;
  }

  let { active = false }: Props = $props();

  const now = Math.floor(Date.now() / 1000);
  const demoNotes = [
    {
      id: 1,
      content: 'Test Tauri v2 transparent window on X11 & Wayland',
      created_at: now - 120,
      updated_at: now - 120
    },
    {
      id: 2,
      content: 'Ship Windows + Linux Notch MVP build',
      created_at: now - 1080,
      updated_at: now - 1080
    }
  ];

  const noop = () => {};
</script>

<div class="notes-live" class:live={active}>
  <NotesPanel {demoNotes} onFocusChange={noop} onAskAgent={noop} />
</div>

<style>
  .notes-live {
    height: 100%;
  }

  .notes-live.live :global(.agent-pill) {
    animation: dictate-pulse 2.6s ease-in-out infinite;
  }

  @keyframes dictate-pulse {
    0%,
    100% {
      box-shadow: 0 0 0 0 rgba(10, 132, 255, 0);
    }
    50% {
      box-shadow: 0 0 0 4px rgba(10, 132, 255, 0.1);
    }
  }
</style>
