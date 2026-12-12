import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import BentoGrid from './BentoGrid.svelte';
import { bento } from '../lib/content';

describe('BentoGrid', () => {
  it('renders four bento cards with the section header', () => {
    const { body } = render(BentoGrid);
    const text = body.replaceAll('&amp;', '&');

    expect(body).toContain('bento__grid');
    expect(text).toContain('03 / PRODUCTIVITY BENTO');
    expect(text).toContain('Voice-first capture, zero clutter');
    expect((body.match(/class="bento-card hover-lift/g) || []).length).toBe(4);

    for (const card of bento) {
      expect(text).toContain(card.title);
      expect(text).toContain(card.description);
      expect(body).toContain(`alt="${card.alt}"`);
    }

    expect((body.match(/alt="[^"]*kurobar/g) || []).length).toBe(4);
  });
});
