import { NOTCH_GEOMETRY, type NotchState } from '../kurobar-ui/core/types';

export type NotchMode = NotchState;
export type IdleVariant = 'mascot' | 'reminder';
export type PeekVariant = 'battery' | 'bluetooth' | 'caps' | 'ai';

export interface PillGeometry {
  width: number;
  height: number;
  radius: number;
  gap: number;
}

/** Real app geometry, scaled in the landing by `--px`. */
export const PILL_GEOMETRY: Record<NotchMode, PillGeometry> = Object.fromEntries(
  Object.entries(NOTCH_GEOMETRY).map(([mode, { width, height, radius }]) => [
    mode,
    { width, height, radius, gap: mode === 'mini' ? 0 : 6 }
  ])
) as Record<NotchMode, PillGeometry>;
