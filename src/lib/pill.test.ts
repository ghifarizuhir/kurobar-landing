import { describe, expect, it } from 'vitest';
import { PILL_GEOMETRY } from './pill';

describe('pill geometry', () => {
  it('mirrors the app state sizes and top gaps', () => {
    expect(PILL_GEOMETRY.mini).toEqual({ width: 96, height: 6, radius: 3, gap: 0 });
    expect(PILL_GEOMETRY.idle).toEqual({ width: 150, height: 30, radius: 15, gap: 6 });
    expect(PILL_GEOMETRY.media).toEqual({ width: 220, height: 32, radius: 16, gap: 6 });
    expect(PILL_GEOMETRY.volume).toEqual({ width: 250, height: 34, radius: 17, gap: 6 });
    expect(PILL_GEOMETRY.peek).toEqual({ width: 320, height: 38, radius: 19, gap: 6 });
    expect(PILL_GEOMETRY.task).toEqual({ width: 420, height: 60, radius: 26, gap: 6 });
    expect(PILL_GEOMETRY.expanded).toEqual({ width: 520, height: 265, radius: 32, gap: 6 });
  });
});

describe('pill geometry drift', () => {
  it('covers exactly the app states', () => {
    expect(Object.keys(PILL_GEOMETRY).sort()).toEqual([
      'expanded', 'idle', 'media', 'mini', 'peek', 'task', 'volume'
    ]);
  });

  it('uses a 6px top gap everywhere but the mini pill', () => {
    for (const [mode, geometry] of Object.entries(PILL_GEOMETRY)) {
      expect(geometry.gap).toBe(mode === 'mini' ? 0 : 6);
    }
  });
});
