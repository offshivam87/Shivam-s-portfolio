"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useSite } from "@/lib/store";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
  strength?: number;
};

/** A link that leans toward the cursor and presses in on tap (Framer Motion). */
export function MagneticButton({ href, children, className = "", external, strength = 0.3 }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const motionOn = useSite((s) => s.motion);
  const touch = useSite((s) => s.touch);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 });
  const active = motionOn && !touch;

  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`inline-flex items-center justify-center gap-2 will-change-transform ${className}`}
      style={active ? { x, y } : undefined}
      whileTap={{ scale: 0.96 }}
      onPointerMove={(e) => {
        if (!active || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.a>
  );
}
