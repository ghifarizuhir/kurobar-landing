import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import SectionHeader from './SectionHeader.svelte';

describe('SectionHeader', () => {
  it('renders the eyebrow and a second-level heading', () => {
    const { body } = render(SectionHeader, {
      props: { eyebrow: '02 / INTERACTIVE STATES', title: 'One pill, five ambient modes' }
    });

    expect(body).toContain('02 / INTERACTIVE STATES');
    expect(body).toContain('<h2');
    expect(body).toContain('One pill, five ambient modes');
  });
});
