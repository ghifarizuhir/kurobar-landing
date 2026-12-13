import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import Hero from './Hero.svelte';
import { hero, site } from '../lib/content';

describe('Hero', () => {
  it('renders the hero copy, CTAs, note, and artwork', () => {
    const { body } = render(Hero);
    const text = body.replaceAll('&amp;', '&');

    expect(text).toContain(hero.eyebrow);
    expect(text).toContain(hero.headline);
    expect(text).toContain(hero.sub);
    expect(body).toContain('<h1');
    expect(text).toContain('Star on GitHub');
    expect(body).toContain(`href="${site.repo}"`);
    expect(text).toContain('Watch releases');
    expect(body).toContain(`href="${site.releases}"`);
    expect(text).toContain('No build yet. Watch releases for the first Linux and Windows build.');
    expect(text).not.toContain('Coming soon');
    expect(body).toContain('role="img"');
    expect(body).toContain(`aria-label="${hero.alt}"`);
    expect(body).toContain('width="1120"');
    expect(body).toContain('height="640"');
    expect(body).toContain('data-mode="expanded"');
    expect(text).toContain('Release to send');
    expect(text).toContain('Headphones · 68%');
  });
});
