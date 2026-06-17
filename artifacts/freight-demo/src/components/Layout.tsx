import { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", position: "relative", color: "#0A0B14" }}>
      {/* Animated background */}
      <div className="scene-bg">
        <div className="scene-grid" />
        <div className="scene-blob-amber" />
        <div className="scene-blob-violet" />
      </div>

      <Navbar />

      <main style={{ flex: 1, paddingTop: 80, display: "flex", flexDirection: "column", position: "relative", zIndex: 10 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={location}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ flex: 1, display: "flex", flexDirection: "column" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
