// import { ReactNode } from "react";
// import { motion, HTMLMotionProps } from "framer-motion";

// interface GlassCardProps extends HTMLMotionProps<"div"> {
//   children: ReactNode;
//   className?: string;
//   heavy?: boolean;
//   hoverLift?: boolean;
// }

// export function GlassCard({ children, className = "", heavy = false, hoverLift = false, style, ...props }: GlassCardProps) {
//   return (
//     <motion.div
//       className={`${heavy ? "liquid-strong" : "liquid"} ${hoverLift ? "liquid-hover liquid-shimmer" : ""} ${className}`}
//       whileHover={hoverLift ? { y: -5, transition: { duration: 0.3, ease: "easeOut" } } : undefined}
//       style={{ borderRadius: 24, ...style }}
//       {...props}
//     >
//       {children}
//     </motion.div>
//   );
// }

import { ReactNode, forwardRef } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import clsx from 'clsx';

interface GlassCardProps extends HTMLMotionProps<'div'> {
  children: ReactNode;
  className?: string;
  heavy?: boolean;
  hoverLift?: boolean;
  liftDistance?: number;
  radius?: number;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  (
    {
      children,
      className,
      heavy = false,
      hoverLift = false,
      liftDistance = 5,
      radius = 24,
      style,
      ...props
    },
    ref,
  ) => {
    return (
      <motion.div
        ref={ref}
        className={clsx(
          heavy ? 'liquid-strong' : 'liquid',
          hoverLift && 'liquid-hover liquid-shimmer',
          className,
        )}
        whileHover={
          hoverLift
            ? { y: -liftDistance, transition: { duration: 0.3, ease: 'easeOut' } }
            : undefined
        }
        style={{ borderRadius: radius, ...style }}
        {...props}
      >
        {children}
      </motion.div>
    );
  },
);

GlassCard.displayName = 'GlassCard';
