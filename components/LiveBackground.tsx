"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";

type LiveBackgroundProps = {
  className?: string;
  variant?: "hero" | "subtle";
};

/**
 * Layered cinematic background:
 *  - aurora gradient sheets that drift
 *  - parallax nebula orbs
 *  - twinkling star field
 *  - vignette + film grain
 *  - mouse-reactive spotlight (hero variant)
 */
export function LiveBackground({ className, variant = "hero" }: LiveBackgroundProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const yA = useTransform(scrollY, [0, 1000], [0, reduce ? 0 : 80]);
  const yB = useTransform(scrollY, [0, 1000], [0, reduce ? 0 : -50]);
  const yC = useTransform(scrollY, [0, 1000], [0, reduce ? 0 : 30]);

  const [mouse, setMouse] = useState({ x: 50, y: 30 });

  useEffect(() => {
    if (variant !== "hero" || reduce) return;
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMouse({ x, y });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [variant, reduce]);

  return (
    <div
      ref={ref}
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
      aria-hidden
    >
      {/* Base radial wash */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_-10%,#0A2540_0%,transparent_55%),radial-gradient(ellipse_60%_45%_at_100%_60%,#001F3F_0%,transparent_55%),radial-gradient(ellipse_60%_45%_at_-10%_85%,#0A2540_0%,transparent_55%)]" />

      {/* Drifting aurora sheets */}
      <motion.div
        className="absolute -inset-40 opacity-60"
        style={
          reduce
            ? { y: yA }
            : { y: yA, filter: "blur(80px)" }
        }
        animate={
          reduce
            ? undefined
            : {
                x: [0, 30, -10, 0],
              }
        }
        transition={
          reduce
            ? undefined
            : {
                duration: 22,
                ease: "easeInOut",
                repeat: Infinity,
              }
        }
      >
        <div className="absolute left-[10%] top-[10%] h-[60vh] w-[60vw] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(45,65,100,0.2),transparent_60%)]" />
        <div className="absolute right-[5%] top-[40%] h-[55vh] w-[55vw] rounded-full bg-[radial-gradient(circle_at_60%_50%,rgba(75,55,105,0.14),transparent_60%)]" />
      </motion.div>

      <motion.div
        className="absolute -inset-40 opacity-50"
        style={reduce ? { y: yB } : { y: yB, filter: "blur(120px)" }}
        animate={
          reduce
            ? undefined
            : {
                x: [0, -40, 20, 0],
              }
        }
        transition={
          reduce
            ? undefined
            : {
                duration: 28,
                ease: "easeInOut",
                repeat: Infinity,
              }
        }
      >
        <div className="absolute left-[40%] top-[55%] h-[60vh] w-[60vw] rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(212,175,119,0.06),transparent_60%)]" />
      </motion.div>

      {/* Mouse spotlight (hero only) */}
      {variant === "hero" && !reduce && (
        <div
          className="absolute inset-0 transition-[background] duration-300"
          style={{
            background: `radial-gradient(600px circle at ${mouse.x}% ${mouse.y}%, rgba(50,60,95,0.16), rgba(80,60,110,0.08), transparent 55%)`,
          }}
        />
      )}

      {/* Star field */}
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y: yC }}>
        {Array.from({ length: 56 }).map((_, i) => {
          const left = (i * 17) % 100;
          const top = (i * 11 + 7) % 100;
          const size = 1 + (i % 3) * 0.5;
          const dur = 2 + (i % 5);
          return (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white/40"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: size,
                height: size,
                boxShadow: i % 7 === 0 ? "0 0 6px rgba(120,100,165,0.55)" : undefined,
              }}
              animate={
                reduce
                  ? undefined
                  : { opacity: [0.08, 0.55, 0.08] }
              }
              transition={
                reduce
                  ? undefined
                  : {
                      duration: dur,
                      repeat: Infinity,
                      delay: (i % 6) * 0.4,
                      ease: "easeInOut",
                    }
              }
            />
          );
        })}
      </motion.div>

      {/* Edge light leaks */}
      <div className="absolute -left-20 top-1/3 h-1/3 w-40 rotate-12 bg-[linear-gradient(90deg,rgba(50,65,100,0.12),rgba(80,60,110,0.08),transparent)] blur-2xl" />
      <div className="absolute -right-20 bottom-1/4 h-1/3 w-40 -rotate-12 bg-[linear-gradient(270deg,rgba(212,175,119,0.08),transparent)] blur-2xl" />

      {/* Top fade for navbar legibility */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cinematic-black/80 to-transparent" />
      {/* Bottom vignette into next section */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-cinematic-black to-transparent" />

      {/* Scanlines (subtle) */}
      <div className="absolute inset-0 opacity-[0.04] [background-image:repeating-linear-gradient(180deg,rgba(255,255,255,0.6)_0px,rgba(255,255,255,0.6)_1px,transparent_1px,transparent_3px)]" />

      {/* Film grain */}
      <div className="absolute inset-0 mix-blend-overlay opacity-[0.05] animate-grain bg-[url('data:image/svg+xml;utf8,<svg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22><filter id=%22n%22><feTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%224%22 stitchTiles=%22stitch%22/></filter><rect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/></svg>')]" />
    </div>
  );
}
