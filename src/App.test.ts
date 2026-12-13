import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import App from './App.svelte';

describe('App shell', () => {
  it('renders the skip link, navigation, sections, and footer', () => {
    const { body } = render(App);
    const text = body.replaceAll('&amp;', '&');

    expect(body).toContain('skip-link');
    expect(body).toContain('<main id="main"');
    expect(body).toContain('id="features"');
    expect(body).toContain('id="workflow"');
    expect(body).toContain('id="specs"');
    expect(text).toContain('FOLLOW THE BUILD');
    expect(text).toContain('Watch releases');
  });
});
