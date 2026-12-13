import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import Footer from './Footer.svelte';
import { footer, site } from '../lib/content';

describe('Footer', () => {
  it('renders the closing CTA, brand, and bottom links', () => {
    const { body } = render(Footer);
    const text = body.replaceAll('&amp;', '&');

    expect(text).toContain('FOLLOW THE BUILD');
    expect(text).toContain(footer.headline);
    expect(text).toContain('Star on GitHub');
    expect(body).toContain(`href="${site.repo}"`);
    expect(text).toContain('Watch releases');
    expect(body).toContain(`href="${site.releases}"`);
    expect(text).toContain('MIT licensed for Linux and Windows. First build in progress.');
    expect(text).not.toContain('Coming soon');
    expect(text).toContain('kurobar');
    expect(text).toContain('TAURI + SVELTE');
    expect(text).toContain(footer.copyright);

    for (const link of footer.links) {
      expect(text).toContain(link.label);
      expect(body).toContain(`href="${link.href}"`);
    }
  });
});
