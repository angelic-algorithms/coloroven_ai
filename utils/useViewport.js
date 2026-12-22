import { useCallback, useEffect, useSyncExternalStore } from 'react';

// Short viewports: iPhone Duo closed (382x580) and open in landscape (951x537),
// plus small phones. Keep in step with the max-height: 640px blocks in the CSS.
export const COMPACT_HEIGHT = '(max-height: 640px)';

export function useMediaQuery(query) {
  const subscribe = useCallback(
    (notify) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', notify);
      return () => mql.removeEventListener('change', notify);
    },
    [query]
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false
  );
}

// Safari paints the areas around the page (such as the strip beside the closed
// iPhone Duo's camera) with the root background, so keep it on the live color.
export function usePageTint(color) {
  useEffect(() => {
    if (color) document.documentElement.style.setProperty('--page-tint', color);
  }, [color]);

  useEffect(() => () => document.documentElement.style.removeProperty('--page-tint'), []);
}
