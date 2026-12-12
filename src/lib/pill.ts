export type NotchMode = 'mini' | 'idle' | 'media' | 'volume' | 'peek' | 'task' | 'expanded';
export type IdleVariant = 'mascot' | 'reminder';
export type PeekVariant = 'battery' | 'bluetooth' | 'caps' | 'ai';

export interface PillGeometry {
  width: number;
  height: number;
  radius: number;
  gap: number;
}

/** Real app geometry, scaled in the landing by `--px`. */
export const PILL_GEOMETRY: Record<NotchMode, PillGeometry> = {
  mini: { width: 96, height: 6, radius: 3, gap: 0 },
  idle: { width: 150, height: 30, radius: 15, gap: 6 },
  media: { width: 220, height: 32, radius: 16, gap: 6 },
  volume: { width: 250, height: 34, radius: 17, gap: 6 },
  peek: { width: 320, height: 38, radius: 19, gap: 6 },
  task: { width: 420, height: 60, radius: 26, gap: 6 },
  expanded: { width: 520, height: 265, radius: 32, gap: 6 }
};
