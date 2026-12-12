import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import App from './App.svelte';

describe('App shell', () => {
  it('renders a main landmark', () => {
    const { body } = render(App);
    expect(body).toContain('<main');
  });
});
