import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import InteractiveStates from './InteractiveStates.svelte';

describe('InteractiveStates', () => {
  it('renders one pill console with three accessible mode tabs', () => {
    const { body } = render(InteractiveStates);
    const text = body.replaceAll('&amp;', '&');

    expect(body).toContain('id="features"');
    expect(text).toContain('02 / INTERACTIVE STATES');
    expect(text).toContain('One pill. Every ambient mode.');
    expect(body).toContain('role="tablist"');
    expect(body).toContain('role="tabpanel"');
    expect((body.match(/role="tab"/g) || []).length).toBe(3);
    expect((body.match(/aria-selected="true"/g) || []).length).toBe(1);

    expect(text).toContain('Collapse');
    expect(text).toContain('Ambient');
    expect(text).toContain('Voice');
    expect(text).toContain('Small enough to disappear.');
    expect(text).toContain('The OS, in a glance.');
    expect(text).toContain('A voice stage, one hover away.');

    expect(text).toContain('Dentist appointment');
    expect(text).toContain('Battery Charging');
    expect(text).toContain('Headphones');
    expect(text).toContain('Hold or Click to Talk');
  });
});
