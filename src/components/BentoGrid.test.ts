import { describe, expect, it } from 'vitest';
import { render } from 'svelte/server';
import BentoGrid from './BentoGrid.svelte';
import { bento } from '../lib/content';

describe('BentoGrid', () => {
  it('renders four live bento panels with captions below', () => {
    const { body } = render(BentoGrid);
    const text = body.replaceAll('&amp;', '&');

    expect(body).toContain('bento__grid');
    expect(text).toContain('03 / EVERYDAY');
    expect(text).toContain('Your desktop, minus the detours.');
    expect((body.match(/class="bento-frame/g) || []).length).toBe(4);
    expect((body.match(/class="fcap\b/g) || []).length).toBe(4);

    for (const card of bento) {
      expect(text).toContain(card.title);
      expect(text).toContain(card.description);
    }

    expect(text).toContain('NOTES · 2');
    expect(text).toContain('Midnight City');
    expect(text).toContain('Claude Code');
    expect(text).toContain('560 × 284 px');

    // Real app chrome + panels, not a re-created shell.
    expect((body.match(/class="expanded-shell/g) || []).length).toBe(3);
    expect((body.match(/class="expanded-header/g) || []).length).toBe(3);
    expect((body.match(/class="status-footer/g) || []).length).toBe(3);
    expect(body).toContain('class="notes-panel');
    expect(body).toContain('class="media-card');
    expect(text).toContain('19:06 · Fri 11 Dec');
    expect(text).toContain('Headphones');
    expect(text).toContain('84%');
  });
});
