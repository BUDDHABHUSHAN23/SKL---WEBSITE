import { ReactNode } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  className?: string;
  heavy?: boolean;
  hoverLift?: boolean;
}

export function GlassCard({ 
  children, 
  className, 
  heavy = false, 
  hoverLift = false,
  ...props 
}: GlassCardProps) {
  return (
    <motion.div
      className={cn(
        heavy ? "glass-card-heavy" : "glass-card",
        "rounded-[24px] overflow-hidden relative",
        className
      )}
      whileHover={hoverLift ? { y: -5, scale: 1.01, transition: { duration: 0.3, ease: "easeOut" } } : undefined}
      {...props}
    >
      {/* Specular highlight overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      {children}
    </motion.div>
  );
}
