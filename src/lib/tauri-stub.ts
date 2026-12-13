// Browser stand-in for the app's Tauri API imports. The app's components
// guard every call with hasTauri(), so these are never reached outside Tauri.
export async function invoke<T>(_cmd: string, _args?: unknown): Promise<T | null> {
  return null;
}

export async function listen<T>(
  _event: string,
  _handler: (event: { payload: T }) => void
): Promise<() => void> {
  return () => {};
}
