import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import NotchDemo from './NotchDemo.svelte';
import { notch } from '../lib/content';

describe('NotchDemo', () => {
  it('renders the expanded notch with the pill layer ready', () => {
    const { body } = render(NotchDemo);
    const text = body.replaceAll('&amp;', '&');

    expect(body).toContain('data-mode="expanded"');
    expect(body).toContain('aria-hidden="true"');
    expect(text).toContain(notch.clock);
    expect(text).toContain(notch.pillClock);
    expect(text).toContain(notch.transcript);
    expect(text).toContain(notch.record);
    expect(text).toContain(notch.battery);
    expect(text).toContain(notch.device);
  });
});
