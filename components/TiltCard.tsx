"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";

type TiltCardProps = {
  /** maximum tilt in degrees */
  max?: number;
  /** glare strength 0-1 */
  glare?: number;
  className?: string;
  children?: React.ReactNode;
};

/**
 * Pointer-tracking 3D tilt card with a moving spotlight gradient.
 * Disabled under prefers-reduced-motion.
 */
export function TiltCard({
  max = 6,
  glare = 0.18,
  className,
  children,
}: TiltCardProps) {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLDivElement>(null);
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);

  const rx = useSpring(useTransform(py, [0, 1], [max, -max]), {
    stiffness: 150,
    damping: 16,
  });
  const ry = useSpring(useTransform(px, [0, 1], [-max, max]), {
    stiffness: 150,
    damping: 16,
  });

  const bg = useTransform(
    [px, py],
    ([xv, yv]) =>
      `radial-gradient(380px circle at ${(xv as number) * 100}% ${
        (yv as number) * 100
      }%, rgba(60,70,100,${glare}), rgba(80,60,100,${glare * 0.6}), transparent 55%)`
  );

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };

  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={
        reduce
          ? undefined
          : { rotateX: rx, rotateY: ry, transformPerspective: 1000 }
      }
      className={cn("relative will-change-transform", className)}
    >
      <div className="relative">
        {children}
        {!reduce && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] mix-blend-screen"
            style={{ background: bg }}
          />
        )}
      </div>
    </motion.div>
  );
}
