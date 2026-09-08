import * as React from 'react';

const MOBILE_BREAKPOINT = 768;

export function useIsMobile() {
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(undefined);

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`);
    const onChange = (e: MediaQueryListEvent | MediaQueryList) => {
      // Prefer the media query's match state for robust detection
      // across DPR/viewport-emulation modes.
      setIsMobile(
        'matches' in e && e.matches
          ? true
          : document.documentElement.clientWidth < MOBILE_BREAKPOINT,
      );
    };
    // Initial state via media query when available
    try {
      setIsMobile(mql.matches);
    } catch (e) {
      setIsMobile(document.documentElement.clientWidth < MOBILE_BREAKPOINT);
    }
    mql.addEventListener('change', onChange as EventListener);
    return () => mql.removeEventListener('change', onChange as EventListener);
  }, []);

  return !!isMobile;
}
