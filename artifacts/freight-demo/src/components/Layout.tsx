// import { ReactNode } from 'react';
// import { Navbar } from './Navbar';
// import { Footer } from './Footer';
// import { motion, AnimatePresence } from 'framer-motion';
// import { useLocation } from 'wouter';

// export function Layout({ children }: { children: ReactNode }) {
//   const [location] = useLocation();

//   return (
//     <div
//       style={{
//         minHeight: '100vh',
//         display: 'flex',
//         flexDirection: 'column',
//         position: 'relative',
//         color: '#1A1A2E',
//         background: '#FAFAFB',
//       }}
//     >
//       {/* Clean dot-grid background */}
//       <div className="scene-bg">
//         <div className="scene-grid" />
//       </div>

//       <a href="#main" className="skip-link">
//         Skip to content
//       </a>

//       <Navbar />

//       <main
//         id="main"
//         style={{
//           flex: 1,
//           paddingTop: 72,
//           display: 'flex',
//           flexDirection: 'column',
//           position: 'relative',
//           zIndex: 10,
//         }}
//       >
//         <AnimatePresence mode="wait">
//           <motion.div
//             key={location}
//             initial={{ opacity: 0, y: 12 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -8 }}
//             transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
//             style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
//           >
//             {children}
//           </motion.div>
//         </AnimatePresence>
//       </main>

//       <Footer />
//     </div>
//   );
// }
import { ReactNode, useEffect } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useLocation } from 'wouter';

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const pathname = location.split('?')[0]; // ignore query-string changes
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        color: '#1A1A2E',
        background: '#FAFAFB',
      }}
    >
      {/* Clean dot-grid background */}
      <div className="scene-bg">
        <div className="scene-grid" />
      </div>

      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Navbar />

      <main
        id="main"
        style={{
          flex: 1,
          paddingTop: 72,
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          zIndex: 10,
        }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={pathname}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
