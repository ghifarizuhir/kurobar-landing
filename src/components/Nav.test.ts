import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import Nav from './Nav.svelte';
import { navLinks, site } from '../lib/content';

describe('Nav', () => {
  it('renders the brand, links, and coming-soon state', () => {
    const { body } = render(Nav);

    expect(body).toContain('kurobar');
    expect(body).toContain('Made for');
    expect(body).toContain(site.repo);

    for (const link of navLinks) {
      expect(body).toContain(link.label);
      expect(body).toContain(`href="${link.href}"`);
    }

    expect(body).toContain('Coming soon');
    expect(body).toContain('aria-disabled="true"');
    expect(body).not.toMatch(/<a[^>]*>\s*Coming soon\s*<\/a>/);
  });
});
