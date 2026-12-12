import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import Eyebrow from './Eyebrow.svelte';

describe('Eyebrow', () => {
  it('renders the tick and text', () => {
    const { body } = render(Eyebrow, {
      props: { text: '05 / ARCHITECTURE' }
    });

    expect(body).toContain('05 / ARCHITECTURE');
    expect(body).toContain('eyebrow__tick');
    expect(body).toContain('aria-hidden="true"');
  });
});
