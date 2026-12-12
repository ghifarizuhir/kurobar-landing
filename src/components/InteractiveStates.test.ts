import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import InteractiveStates from './InteractiveStates.svelte';
import { states } from '../lib/content';

describe('InteractiveStates', () => {
  it('renders three state cards under the features anchor', () => {
    const { body } = render(InteractiveStates);
    const text = body.replaceAll('&amp;', '&');

    expect(body).toContain('id="features"');
    expect(text).toContain('02 / INTERACTIVE STATES');
    expect(text).toContain('One pill, five ambient modes');
    expect((body.match(/class="state-card hover-lift/g) || []).length).toBe(3);

    for (const card of states) {
      expect(text).toContain(card.title);
      expect(text).toContain(card.description);
      expect(body).toContain(`alt="${card.alt}"`);
    }

    expect((body.match(/alt="[^"]*kurobar/g) || []).length).toBe(3);
  });
});
