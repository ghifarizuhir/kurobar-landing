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
    expect(text).toContain('Download latest');
    expect(body).toContain(`href="${site.latestRelease}"`);
    expect(text).toContain('Star on GitHub');
    expect(body).toContain(`href="${site.repo}"`);
    expect(text).toContain(hero.note);
    expect(text).not.toContain('Watch releases');
    expect(text).not.toContain('No build yet');
    expect(body).toContain('role="img"');
    expect(body).toContain(`aria-label="${hero.alt}"`);
    expect(body).toContain('width="1120"');
    expect(body).toContain('height="640"');
    expect(body).toContain('data-mode="expanded"');
    expect(text).toContain('Release to send');
    expect(text).toContain('Headphones · 68%');
  });
});
