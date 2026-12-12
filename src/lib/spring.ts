export interface SpringConfig {
  omega: number;
  zeta: number;
}

export const SpringPresets = {
  Bouncy: { omega: 16.5, zeta: 0.64 },
  Snappy: { omega: 20.0, zeta: 0.58 },
  Smooth: { omega: 18.0, zeta: 1.0 }
} as const satisfies Record<string, SpringConfig>;

export interface SpringState {
  value: number;
  velocity: number;
}

export function stepSpring(
  state: SpringState,
  target: number,
  config: SpringConfig,
  dtSeconds: number
): SpringState {
  const dt = Math.min(Math.max(dtSeconds, 0), 0.05);
  const { omega, zeta } = config;
  const displacement = state.value - target;
  const accel = -omega * omega * displacement - 2 * zeta * omega * state.velocity;
  const velocity = state.velocity + accel * dt;
  const value = state.value + velocity * dt;
  return { value, velocity };
}
