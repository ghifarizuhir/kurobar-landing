import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import Nav from './Nav.svelte';
import { navLinks, site } from '../lib/content';

describe('Nav', () => {
  it('renders the brand, links, and primary CTA', () => {
    const { body } = render(Nav);

    expect(body).toContain('kurobar');
    expect(body).toContain('Made for');

    for (const link of navLinks) {
      expect(body).toContain(link.label);
      expect(body).toContain(`href="${link.href}"`);
    }

    expect(body).toContain('Download');
    expect(body).toContain(`href="${site.latestRelease}"`);
    expect(body).not.toContain('Coming soon');
  });
});
