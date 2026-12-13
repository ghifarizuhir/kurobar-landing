<script lang="ts">
  import { hero } from '../lib/content';
  import Button from './ui/Button.svelte';
  import NotchDemo from './NotchDemo.svelte';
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
        href={hero.secondaryCta.href}
        variant={hero.secondaryCta.variant}
        disabled={hero.secondaryCta.disabled}
      />
    </div>

    <p class="hero__note">{hero.note}</p>

    <div class="hero__art" role="img" aria-label={hero.alt}>
      <div class="hero__stage">
        <img
          class="hero__desktop"
          src={hero.image}
          alt=""
          width={hero.width}
          height={hero.height}
          loading="eager"
          fetchpriority="high"
        />
        <NotchDemo />
      </div>
    </div>
  </div>
</section>

<style>
  .hero {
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
    container-type: inline-size;
  }

  .hero__stage {
    --px: calc(100cqw / 1120);
    position: relative;
    width: 100%;
    aspect-ratio: 1120 / 640;
  }

  .hero__desktop {
    width: 100%;
    height: 100%;
    filter: drop-shadow(
      0 calc(28 * var(--px)) calc(64 * var(--px)) rgba(15, 23, 42, 0.14)
    );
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
