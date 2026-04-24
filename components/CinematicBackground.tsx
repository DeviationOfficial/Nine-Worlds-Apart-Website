"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export function CinematicBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 40]);
  const y2 = useTransform(scrollY, [0, 800], [0, reduce ? 0 : -24]);
  const opacity = useTransform(scrollY, [0, 500], [1, reduce ? 1 : 0.65]);

  return (
    <div
      ref={ref}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,#0A2540,transparent_55%),radial-gradient(ellipse_60%_40%_at_100%_50%,#001F3F,transparent_50%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-cinematic-void/40 via-cinematic-void/80 to-cinematic-black" />

      <motion.div
        className="absolute -left-1/4 top-0 h-[120%] w-1/2 bg-[radial-gradient(circle_at_30%_30%,rgba(45,65,100,0.1),transparent_55%)] blur-3xl"
        style={reduce ? undefined : { y: y1, opacity }}
      />
      <motion.div
        className="absolute -right-1/3 bottom-0 h-3/4 w-2/3 bg-[radial-gradient(circle_at_70%_40%,rgba(80,60,100,0.08),transparent_50%)] blur-3xl"
        style={reduce ? undefined : { y: y2, opacity }}
      />

      <div className="absolute inset-0">
        {Array.from({ length: 32 }).map((_, i) => {
          const left = ((i * 13) % 100) + (i % 3) * 0.2;
          const top = ((i * 7 + i * i) % 100) * 0.4 + 5;
          const size = 1 + (i % 3);
          const delay = (i * 0.3) % 3;
          return (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white/30"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: size,
                height: size,
              }}
              animate={
                reduce
                  ? undefined
                  : {
                      opacity: [0.1, 0.45, 0.1],
                    }
              }
              transition={
                reduce
                  ? undefined
                  : { duration: 3 + (i % 4), repeat: Infinity, delay }
              }
            />
          );
        })}
      </div>

      <div
        className={cn(
          "absolute inset-0 mix-blend-overlay opacity-[0.035] animate-grain",
          "bg-[url('data:image/svg+xml,%3Csvg viewBox=%220%200%20256%20256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E')]"
        )}
      />

      <svg
        className="absolute bottom-0 left-0 right-0 h-32 w-full text-white/5"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
      >
        <path
          d="M0,40 C360,0 1080,80 1440,20 L1440,80 L0,80 Z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
