import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import Footer from './Footer.svelte';
import { footer, site } from '../lib/content';

describe('Footer', () => {
  it('renders the closing CTA, brand, and bottom links', () => {
    const { body } = render(Footer);
    const text = body.replaceAll('&amp;', '&');

    expect(text).toContain('AVAILABLE NOW');
    expect(text).toContain(footer.headline);
    expect(text).toContain('Download latest');
    expect(body).toContain(`href="${site.latestRelease}"`);
    expect(text).toContain('Star on GitHub');
    expect(body).toContain(`href="${site.repo}"`);
    expect(text).toContain(footer.meta);
    expect(text).not.toContain('Watch releases');
    expect(text).not.toContain('First build in progress');
    expect(text).toContain('kurobar');
    expect(text).toContain('TAURI + SVELTE');
    expect(text).toContain(footer.copyright);

    for (const link of footer.links) {
      expect(text).toContain(link.label);
      expect(body).toContain(`href="${link.href}"`);
    }
  });
});
