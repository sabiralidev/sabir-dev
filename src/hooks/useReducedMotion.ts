import { useSyncExternalStore } from 'react';

const preference = () => window.matchMedia('(prefers-reduced-motion: reduce)');
function subscribe(onChange: () => void) {
  const media = preference();
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
}
export const useReducedMotion = () =>
  useSyncExternalStore(
    subscribe,
    () => preference().matches,
    () => true,
  );
