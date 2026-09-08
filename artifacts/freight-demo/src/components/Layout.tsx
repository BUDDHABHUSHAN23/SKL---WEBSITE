import Navbar from '@/components/Navbar';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ReactNode, useEffect, useMemo } from 'react';
import { useLocation } from 'wouter';
import { Footer } from './Footer';

// Expose the current layout width (document/client width) to CSS so
// components can prefer it over `window.innerWidth` when aligning
// fixed elements. This avoids mismatches under high-DPR emulation.

// Animation variants for better reusability
const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

const pageTransition = {
  duration: 0.28,
  ease: 'easeInOut' as const,
};

// Layout styles extracted for better performance
const layoutStyles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column' as const,
    position: 'relative' as const,
    color: '#1A1A2E',
    background: '#FAFAFB',
  },
  main: {
    flex: 1,
    paddingTop: 'var(--navbar-height, 72px)',
    display: 'flex',
    flexDirection: 'column' as const,
    position: 'relative' as const,
    zIndex: 10,
  },
  content: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column' as const,
  },
};

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const shouldReduceMotion = useReducedMotion();

  // Extract pathname without query params for stable keys
  const pathname = useMemo(() => location.split('?')[0], [location]);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  // Publish the layout width (documentElement.clientWidth) as a CSS variable
  // so fixed elements (header, backgrounds) can align to the layout width
  // instead of `window.innerWidth` which may include device pixel scaling.
  useEffect(() => {
    const setLayoutWidth = () => {
      try {
        const w = document.documentElement.clientWidth || window.innerWidth;
        document.documentElement.style.setProperty('--layout-width', `${w}px`);
      } catch (e) {}
    };
    setLayoutWidth();
    window.addEventListener('resize', setLayoutWidth, { passive: true });
    return () => window.removeEventListener('resize', setLayoutWidth);
  }, []);

  // Memoize animation props to prevent unnecessary re-renders
  const animationProps = useMemo(() => {
    if (shouldReduceMotion) {
      return {
        initial: false,
        animate: { opacity: 1, y: 0 },
        exit: undefined,
        transition: { duration: 0 },
      };
    }

    return {
      initial: pageVariants.initial,
      animate: pageVariants.animate,
      exit: pageVariants.exit,
      transition: pageTransition,
    };
  }, [shouldReduceMotion]);

  return (
    <div style={layoutStyles.container}>
      {/* Clean dot-grid background - inline styles ensure the background
          uses the viewport width (avoids JS/viewport measurement mismatches) */}
      <div
        className="scene-bg"
        aria-hidden="true"
        style={{ left: 0, right: 0, top: 0, bottom: 0, width: '100vw', boxSizing: 'border-box' }}
      >
        <div
          className="scene-grid"
          style={{ left: 0, right: 0, width: '100%', boxSizing: 'border-box' }}
        />
      </div>

      {/* Accessibility: Skip to content link */}
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main id="main" style={layoutStyles.main}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div key={pathname} {...animationProps} style={layoutStyles.content}>
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
