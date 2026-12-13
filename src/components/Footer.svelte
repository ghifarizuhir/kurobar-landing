<script lang="ts">
  import { footer } from '../lib/content';
  import Button from './ui/Button.svelte';
  import Eyebrow from './ui/Eyebrow.svelte';
</script>

<footer class="footer">
  <div class="container footer__inner">
    <div class="footer__main">
      <div class="footer__pitch">
        <Eyebrow text={footer.eyebrow} tone="dark" />
        <h2 class="footer__headline">{footer.headline}</h2>

        <div class="footer__ctas">
          <Button
            label={footer.primaryCta.label}
            href={footer.primaryCta.href}
            variant={footer.primaryCta.variant}
            size={footer.primaryCta.size}
          />
          <Button
            label={footer.secondaryCta.label}
            href={footer.secondaryCta.href}
            variant={footer.secondaryCta.variant}
            size={footer.secondaryCta.size}
            disabled={footer.secondaryCta.disabled}
          />
        </div>

        <p class="footer__meta">
          <span class="footer__dot" aria-hidden="true"></span>
          {footer.meta}
        </p>
      </div>

      <div class="footer__brand">
        <span class="footer__notch" aria-hidden="true"></span>
        <p class="footer__wordmark">kurobar</p>
        <p class="footer__brand-meta">{footer.brandMeta}</p>
      </div>
    </div>

    <div class="footer__bottom">
      <p class="footer__copyright">{footer.copyright}</p>
      <nav class="footer__links" aria-label="Footer">
        {#each footer.links as link (link.label)}
          <a href={link.href}>{link.label}</a>
        {/each}
      </nav>
    </div>
  </div>
</footer>

<style>
  .footer {
    padding: 48px 0 32px;
    background: var(--dark);
    color: var(--dark-ink);
  }

  .footer__main {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 48px;
    min-height: 172px;
  }

  .footer__pitch {
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
    max-width: 800px;
  }

  .footer__headline {
    color: var(--dark-ink);
    font-size: 40px;
    font-weight: 700;
    letter-spacing: -1px;
    line-height: 1.15;
  }

  .footer__ctas {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 4px;
  }

  .footer__meta {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--dark-ink-2);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 1px;
    line-height: 1.2;
  }

  .footer__dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: var(--green);
  }

  .footer__brand {
    display: flex;
    flex: 0 0 300px;
    flex-direction: column;
    align-items: flex-end;
    gap: 12px;
  }

  .footer__notch {
    width: 96px;
    height: 6px;
    border-radius: 3px;
    background: rgba(255, 255, 255, 0.08);
  }

  .footer__wordmark {
    color: var(--dark-ink);
    font-size: 56px;
    font-weight: 700;
    letter-spacing: -1.5px;
    line-height: 1;
  }

  .footer__brand-meta {
    color: var(--dark-ink-2);
    font-family: var(--font-mono);
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 1.2px;
    line-height: 1.2;
    text-align: right;
  }

  .footer__bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    height: 48px;
    border-top: 1px solid rgba(255, 255, 255, 0.08);
  }

  .footer__copyright,
  .footer__links a {
    color: var(--dark-ink-2);
    font-size: 12px;
    font-weight: 500;
    line-height: 1.4;
  }

  .footer__links {
    display: flex;
    align-items: center;
    gap: 16px;
  }

  .footer__links a:hover {
    color: var(--dark-ink);
  }

  @media (max-width: 1023px) {
    .footer__main {
      align-items: flex-start;
      flex-direction: column;
      gap: 32px;
      min-height: 0;
    }

    .footer__brand {
      align-items: flex-start;
      flex-basis: auto;
    }

    .footer__brand-meta {
      text-align: left;
    }

    .footer__bottom {
      align-items: flex-start;
      flex-direction: column;
      height: auto;
      padding-top: 16px;
    }

    .footer__links {
      flex-wrap: wrap;
    }
  }
</style>
