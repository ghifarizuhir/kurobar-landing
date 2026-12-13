import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import Button from './Button.svelte';
import { site } from '../../lib/content';

describe('Button', () => {
  it('renders an anchor when href is present', () => {
    const { body } = render(Button, {
      props: { label: 'Star on GitHub', href: site.repo }
    });

    expect(body).toContain('<a');
    expect(body).toContain(`href="${site.repo}"`);
  });

  it('renders a disabled span when disabled', () => {
    const { body } = render(Button, {
      props: { label: 'Disabled action', disabled: true }
    });

    expect(body).not.toContain('<a');
    expect(body).toContain('aria-disabled="true"');
  });
});
