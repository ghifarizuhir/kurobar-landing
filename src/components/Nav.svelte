<script lang="ts">
  import { onMount } from 'svelte';
  import { navBrand, navLinks, site } from '../lib/content';
  import { isScrolled } from '../lib/scroll';
  import Button from './ui/Button.svelte';

  let scrolled = $state(false);

  onMount(() => {
    const onScroll = () => (scrolled = isScrolled(window.scrollY));
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  });
</script>

<header class="nav" class:nav--scrolled={scrolled} id="top">
  <div class="container nav__inner">
    <div class="nav__left">
      <a class="nav__brand" href="#top">
        <img
          class="nav__mark"
          src={navBrand.logoMark}
          alt=""
          width="28"
          height="28"
          aria-hidden="true"
        />
        <span class="nav__wordmark">{navBrand.wordmark}</span>
      </a>

      <div class="nav__os">
        <span>{navBrand.madeFor}</span>
        <img src={navBrand.iconLinux} alt="Linux" width="14" height="14" />
        <img src={navBrand.iconWindows} alt="Windows" width="14" height="14" />
      </div>
    </div>

    <nav class="nav__links" aria-label="Main">
      {#each navLinks as link (link.label)}
        <a href={link.href}>{link.label}</a>
      {/each}
    </nav>

    <div class="nav__right">
      <a class="nav__github" href={site.repo}>GitHub</a>
      <Button label="Coming soon" variant="muted" size="sm" disabled />
    </div>
  </div>
</header>

<style>
  .nav {
    position: sticky;
    top: 0;
    z-index: 50;
    background: transparent;
  }

  .nav--scrolled {
    border-bottom: 1px solid var(--border);
    background: rgba(255, 255, 255, 0.86);
    backdrop-filter: blur(12px);
  }

  :global(html[data-nav-theme='dark']) .nav {
    --ink: #f8fafc;
    --ink-2: #8fa1b3;
    --ink-3: #8fa1b3;
    --border: rgba(255, 255, 255, 0.12);
    --border-strong: rgba(255, 255, 255, 0.2);
    --btn-muted-bg: rgba(255, 255, 255, 0.08);
    --btn-muted-ink: #8fa1b3;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    background: rgba(8, 11, 15, 0.86);
    backdrop-filter: blur(12px);
  }

  .nav__inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 32px;
    height: 72px;
  }

  .nav__left {
    display: flex;
    align-items: center;
    gap: 16px;
    min-width: 0;
  }

  .nav__brand {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .nav__mark {
    width: 28px;
    height: 28px;
  }

  .nav__wordmark {
    color: var(--ink);
    font-size: 18px;
    font-weight: 700;
    letter-spacing: -0.4px;
  }

  .nav__os {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 26px;
    padding: 0 10px;
    border: 1px solid var(--border);
    border-radius: var(--r-pill);
    color: var(--ink-3);
    font-size: 11px;
    font-weight: 600;
  }

  .nav__os img {
    width: 14px;
    height: 14px;
  }

  .nav__links {
    display: flex;
    align-items: center;
    gap: 28px;
  }

  .nav__links a {
    color: var(--ink-2);
    font-size: 13px;
    font-weight: 500;
    transition: color 0.15s ease;
  }

  .nav__links a:hover {
    color: var(--ink);
  }

  .nav__right {
    display: flex;
    align-items: center;
    gap: 18px;
  }

  .nav__github {
    color: var(--ink);
    font-size: 13px;
    font-weight: 600;
  }

  .nav__github:hover {
    color: var(--ink-3);
  }

  @media (max-width: 1023px) {
    .nav__links,
    .nav__os,
    .nav__github {
      display: none;
    }
  }
</style>
