<script lang="ts">
  import type { ButtonSize, ButtonVariant } from '../../lib/content';

  interface Props {
    label: string;
    href?: string;
    variant?: ButtonVariant;
    size?: ButtonSize;
    disabled?: boolean;
    ariaLabel?: string;
  }

  let {
    label,
    href,
    variant = 'dark',
    size = 'md',
    disabled = false,
    ariaLabel
  }: Props = $props();
</script>

{#if href && !disabled}
  <a class="btn btn--{variant} btn--{size}" href={href} aria-label={ariaLabel}>{label}</a>
{:else}
  <span
    class="btn btn--{variant} btn--{size}"
    aria-disabled={disabled ? 'true' : undefined}
    aria-label={ariaLabel}>{label}</span>
{/if}

<style>
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: var(--r-pill);
    font-family: var(--font-sans);
    font-weight: 600;
    line-height: 1;
    white-space: nowrap;
    text-decoration: none;
    transition:
      transform 0.15s ease,
      background-color 0.15s ease,
      border-color 0.15s ease,
      opacity 0.15s ease;
  }

  .btn--sm {
    height: 36px;
    padding: 0 16px;
    font-size: 13px;
  }

  .btn--md {
    height: 46px;
    padding: 0 24px;
    font-size: 14px;
  }

  .btn--lg {
    height: 48px;
    padding: 0 28px;
    font-size: 14px;
  }

  .btn--dark {
    background: var(--ink);
    color: #fff;
  }

  .btn--outline {
    border: 1px solid var(--border-strong);
    background: #fff;
    color: var(--ink);
  }

  .btn--muted {
    background: var(--btn-muted-bg, var(--border));
    color: var(--btn-muted-ink, var(--ink-3));
  }

  .btn--light {
    background: #fff;
    color: var(--dark);
  }

  .btn--ghost {
    border: 1px solid rgba(255, 255, 255, 0.16);
    background: transparent;
    color: var(--dark-ink);
  }

  .btn--contrast {
    background: var(--btn-contrast-bg, var(--ink));
    color: var(--btn-contrast-ink, #fff);
  }

  .btn[aria-disabled='true'] {
    cursor: not-allowed;
    opacity: 0.7;
  }

  .btn--outline[aria-disabled='true'] {
    border-color: var(--border);
    color: var(--ink-4);
  }

  .btn--ghost[aria-disabled='true'] {
    color: var(--dark-ink-2);
  }

  .btn:not([aria-disabled='true']):hover {
    transform: translateY(-1px);
  }

  .btn:not([aria-disabled='true']):active {
    transform: scale(0.98);
  }

  @media (prefers-reduced-motion: reduce) {
    .btn:hover,
    .btn:active {
      transform: none;
    }
  }
</style>
