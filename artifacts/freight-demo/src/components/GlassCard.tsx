import { ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  className?: string;
  heavy?: boolean;
  hoverLift?: boolean;
}

export function GlassCard({ children, className = "", heavy = false, hoverLift = false, style, ...props }: GlassCardProps) {
  return (
    <motion.div
      className={`${heavy ? "liquid-strong" : "liquid"} ${hoverLift ? "liquid-hover liquid-shimmer" : ""} ${className}`}
      whileHover={hoverLift ? { y: -5, transition: { duration: 0.3, ease: "easeOut" } } : undefined}
      style={{ borderRadius: 24, ...style }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
