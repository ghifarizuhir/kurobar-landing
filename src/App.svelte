<script lang="ts">
  import Architecture from './components/Architecture.svelte';
  import BentoGrid from './components/BentoGrid.svelte';
  import Footer from './components/Footer.svelte';
  import Hero from './components/Hero.svelte';
  import InteractiveStates from './components/InteractiveStates.svelte';
  import Nav from './components/Nav.svelte';
  import Workflow from './components/Workflow.svelte';
</script>

<a class="skip-link" href="#main">Skip to content</a>
<Nav />

<main id="main">
  <Hero />
  <InteractiveStates />
  <BentoGrid />
  <Workflow />
  <Architecture />
</main>

<Footer />
