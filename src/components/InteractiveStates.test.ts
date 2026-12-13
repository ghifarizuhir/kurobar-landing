import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import InteractiveStates from './InteractiveStates.svelte';

describe('InteractiveStates', () => {
  it('renders the scroll-driven pill story with a caption below the window', () => {
    const { body } = render(InteractiveStates);
    const text = body.replaceAll('&amp;', '&');

    expect(body).toContain('id="features"');
    expect(text).toContain('02 / ONE PILL');
    expect(text).toContain('One pill. From a line to a workspace.');
    expect(text).toContain('Scroll through the states.');

    expect(body).toContain('states__scroll');
    expect(body).toContain('fcaps');
    expect(body).toContain('fcap');
    expect(body).toContain('aria-live="polite"');

    expect(text).toContain('Small enough to disappear.');
    expect(text).toContain('The OS, in a glance.');
    expect(text).toContain('One hover from a conversation.');
    expect(text).toContain('The window you were already in.');

    expect(text).toContain('Notes that start as speech');
    expect(text).toContain('Clicks go through');
    expect(body).toContain('story-index');

    expect(text).toContain('18:59');
    expect(body).toContain('notch-body');
    expect(body).toContain('film__notch');
    expect(text).toContain('150×30');
    expect(text).toContain('96×6');
  });
});
