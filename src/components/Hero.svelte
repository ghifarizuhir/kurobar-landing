<script lang="ts">
  import { hero } from '../lib/content';
  import Button from './ui/Button.svelte';
</script>

<section class="hero" id="hero">
  <div class="container hero__inner">
    <p class="hero__eyebrow">
      <span class="hero__dot" aria-hidden="true"></span>
      {hero.eyebrow}
    </p>

    <h1 class="hero__headline">{hero.headline}</h1>
    <p class="hero__sub">{hero.sub}</p>

    <div class="hero__ctas">
      <Button
        label={hero.primaryCta.label}
        href={hero.primaryCta.href}
        variant={hero.primaryCta.variant}
      />
      <Button
        label={hero.secondaryCta.label}
        variant={hero.secondaryCta.variant}
        disabled={hero.secondaryCta.disabled}
      />
    </div>

    <p class="hero__note">{hero.note}</p>

    <div class="hero__art">
      <img
        src={hero.image}
        alt={hero.alt}
        width={hero.width}
        height={hero.height}
        loading="eager"
        fetchpriority="high"
      />
    </div>
  </div>
</section>

<style>
  .hero {
    overflow: clip;
    padding: 56px 0 48px;
  }

  .hero__inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    text-align: center;
  }

  .hero__eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 12px;
    border: 1px solid var(--border);
    border-radius: var(--r-pill);
    color: var(--ink-2);
    font-size: 12px;
    font-weight: 600;
    line-height: 1.4;
  }

  .hero__dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--green);
  }

  .hero__headline {
    max-width: 1000px;
    color: var(--ink);
    font-size: var(--text-h1);
    font-weight: 700;
    letter-spacing: -1.5px;
    line-height: 1.08;
  }

  .hero__sub {
    max-width: 680px;
    color: var(--ink-3);
    font-size: 18px;
    line-height: 1.5;
  }

  .hero__ctas {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 12px;
    margin-top: 8px;
  }

  .hero__note {
    color: var(--ink-3);
    font-size: 13px;
    line-height: 1.5;
  }

  .hero__art {
    width: 100%;
    max-width: 1120px;
    margin-top: 40px;
  }

  .hero__art img {
    width: 100%;
    height: auto;
    filter: drop-shadow(0 18px 40px rgba(15, 23, 42, 0.1));
  }

  .hero__inner > * {
    animation: rise-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .hero__inner > :nth-child(2) {
    animation-delay: 80ms;
  }

  .hero__inner > :nth-child(3) {
    animation-delay: 160ms;
  }

  .hero__inner > :nth-child(4) {
    animation-delay: 240ms;
  }

  .hero__inner > :nth-child(5) {
    animation-delay: 320ms;
  }

  .hero__inner > :nth-child(6) {
    animation-delay: 400ms;
  }

  @keyframes rise-in {
    from {
      opacity: 0;
      transform: translateY(12px);
    }

    to {
      opacity: 1;
      transform: none;
    }
  }

  @media (max-width: 1023px) {
    .hero {
      padding: 40px 0 32px;
    }

    .hero__headline {
      letter-spacing: -1px;
    }

    .hero__sub {
      font-size: 16px;
    }

    .hero__art {
      margin-top: 24px;
    }
  }
</style>
