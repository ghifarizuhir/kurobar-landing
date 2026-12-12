import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import Architecture from './Architecture.svelte';
import { architecture } from '../lib/content';

describe('Architecture', () => {
  it('renders the narrative and the four-row spec panel', () => {
    const { body } = render(Architecture);
    const text = body.replaceAll('&amp;', '&');

    expect(body).toContain('id="specs"');
    expect(text).toContain('05 / ARCHITECTURE');
    expect(text).toContain('Engineered to be invisible.');
    expect(text).toContain(architecture.description);
    expect(text).toContain('NATIVE STACK');

    for (const chip of architecture.chips) {
      expect(text).toContain(chip);
    }

    expect(text).toContain('SYSTEM SPEC');
    expect(text).toContain('LINUX + WINDOWS');
    expect((body.match(/class="spec-row\b/g) || []).length).toBe(4);

    for (const row of architecture.rows) {
      expect(text).toContain(row.index);
      expect(text).toContain(row.key);
      expect(text).toContain(row.value);
    }
  });
});
