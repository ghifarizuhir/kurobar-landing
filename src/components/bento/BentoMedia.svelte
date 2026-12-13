<script lang="ts">
  import MediaPlayerCard from '../../../../app/src/components/MediaPlayerCard.svelte';

  interface Props {
    active?: boolean;
  }

  let { active = false }: Props = $props();

  const DURATION = 163;
  const START = 84;

  let position = $state(START);

  $effect(() => {
    if (!active) return;

    const timer = setInterval(() => {
      position = position + 1.4 >= DURATION ? START : position + 1.4;
    }, 180);

    return () => clearInterval(timer);
  });

  const art =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6d5dfc"/><stop offset="0.56" stop-color="#2f7cf6"/><stop offset="1" stop-color="#31c8ff"/></linearGradient></defs><rect width="80" height="80" fill="url(#g)"/><path d="M31 24 L58 40 L31 56 Z" fill="#ffffff"/></svg>'
    );

  const noop = () => {};

  let media = $derived({
    has_media: true,
    playing: true,
    title: 'Midnight City',
    artist: 'M83 · Hurry Up, We’re Dreaming',
    source_app: 'Spotify',
    art_url: art,
    position_secs: Math.floor(position),
    duration_secs: DURATION,
    shuffle: false,
    repeat: false
  });
</script>

<div class="media-live">
  <MediaPlayerCard {media} onAction={noop} />
</div>

<style>
  .media-live {
    display: flex;
    align-items: center;
    height: 100%;
    width: 100%;
  }
</style>
