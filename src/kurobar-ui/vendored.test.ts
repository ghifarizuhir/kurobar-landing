import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import { Icon, NotchShell } from './index';
import { ICON_NAMES } from './components/Icon.svelte';

describe('vendored notch components', () => {
  it('renders an icon from the vendored svg set', () => {
    const { body } = render(Icon, { props: { name: 'play' } });

    expect(body).toContain('icon-wrap');
    expect(body).toContain('<svg');
  });

  it('renders the notch shell frame', () => {
    const { body } = render(NotchShell, {
      props: { notchState: 'idle', onStateChange: () => {} }
    });

    expect(body).toContain('overlay-stage');
    expect(body).toContain('notch-body');
  });

  it('maps every icon name to an svg', () => {
    for (const name of ICON_NAMES) {
      const { body } = render(Icon, { props: { name } });
      expect(body, `missing svg for icon "${name}"`).toContain('<svg');
    }
  });
});
