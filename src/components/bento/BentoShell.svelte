<script lang="ts">
  import type { Snippet } from 'svelte';
  import ExpandedShell from '../../../../app/src/components/ExpandedShell.svelte';
  import type {
    BatterySnapshot,
    BluetoothDevice,
    VolumeSnapshot
  } from '../../../../app/src/components/StatusFooter.svelte';

  type ShellTool = 'home' | 'media' | 'notes' | 'reminders' | 'ai' | 'settings';

  interface Props {
    activeTool: ShellTool;
    children: Snippet;
  }

  let { activeTool, children }: Props = $props();

  const noop = () => {};

  const battery: BatterySnapshot = { present: true, percent: 84, charging: true };
  const bluetooth: BluetoothDevice[] = [
    { name: 'Headphones', battery_percent: 68, connected: true }
  ];
  const volume: VolumeSnapshot = { percent: 68, muted: false };
</script>

<div class="shell-live">
  <ExpandedShell
    clock="19:06"
    dateLabel="Fri 11 Dec"
    {activeTool}
    onSelectTool={noop}
    {battery}
    {bluetooth}
    {volume}
    onVolumeChange={noop}
    onToggleMute={noop}
  >
    {@render children()}
  </ExpandedShell>
</div>

<style>
  .shell-live {
    height: 100%;
  }

  /* The app shell is 520px wide; on phones the footer needs one compact cut. */
  @media (max-width: 767px) {
    .shell-live :global(.status-footer .chip:nth-child(2) .dev-name),
    .shell-live :global(.status-footer .chip:nth-child(2) .tnum) {
      display: none;
    }
  }
</style>
