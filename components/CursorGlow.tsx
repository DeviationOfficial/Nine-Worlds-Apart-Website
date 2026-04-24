"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Global cursor spotlight. Sits fixed on top of the page (pointer-events: none)
 * and follows the mouse with a gentle teal glow. Disabled on touch / reduced motion.
 */
export function CursorGlow() {
  const reduce = useReducedMotion();
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const mql = window.matchMedia("(pointer: fine)");
    setSupported(mql.matches);
    const onChange = () => setSupported(mql.matches);
    mql.addEventListener?.("change", onChange);
    return () => mql.removeEventListener?.("change", onChange);
  }, [reduce]);

  useEffect(() => {
    if (!supported) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setPos({ x: e.clientX, y: e.clientY }));
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [supported]);

  if (!supported || !pos) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[5] mix-blend-screen"
      style={{
        background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(50,60,95,0.12), rgba(90,70,120,0.08), transparent 60%)`,
      }}
    />
  );
}
