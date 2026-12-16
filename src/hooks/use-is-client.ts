import { useSyncExternalStore } from 'react';

const subscribe = (): (() => void) => () => undefined;

export function useIsClient(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
