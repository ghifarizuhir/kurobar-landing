import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import InteractiveStates from './InteractiveStates.svelte';

describe('InteractiveStates', () => {
  it('renders the scroll-driven pill story with three chapter links', () => {
    const { body } = render(InteractiveStates);
    const text = body.replaceAll('&amp;', '&');

    expect(body).toContain('id="features"');
    expect(text).toContain('02 / INTERACTIVE STATES');
    expect(text).toContain('One pill. Every ambient mode.');
    expect(text).toContain('Scroll to move through every state.');

    expect(body).toContain('states__scroll');
    expect(body).toContain('aria-current="step"');
    expect((body.match(/aria-current="step"/g) || []).length).toBe(1);

    expect(text).toContain('01 / Collapse');
    expect(text).toContain('02 / Ambient');
    expect(text).toContain('03 / Voice');
    expect(text).toContain('Small enough to disappear.');
    expect(text).toContain('The OS, in a glance.');
    expect(text).toContain('One hover from a conversation.');

    expect(text).toContain('Dentist appointment');
    expect(text).toContain('Battery Charging');
    expect(text).toContain('Headphones');
    expect(text).toContain('Hold or Click to Talk');
    expect(text).toContain('H 30 · R 15 · GAP 6');
  });
});
