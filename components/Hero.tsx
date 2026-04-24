"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Headphones, Mail, ListMusic } from "lucide-react";
import { useRef } from "react";
import { LiveBackground } from "@/components/LiveBackground";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/MagneticButton";
import { Marquee } from "@/components/Marquee";
import { site } from "@/lib/site-data";
import { cn } from "@/lib/utils";

const CAPABILITIES = [
  "Trailer Music",
  "Hybrid Orchestral",
  "Film Scoring",
  "Sync Licensing",
  "Coaching",
  "Mixing & Mastering",
  "Game Music",
  "Advertising",
] as const;

function AmbientWaveform({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <div
      className={cn(
        "flex h-16 w-full items-end justify-center gap-[3px]",
        className
      )}
      aria-hidden
    >
      {Array.from({ length: 64 }).map((_, i) => {
        const baseH = 18 + ((i * 7) % 60);
        return (
          <motion.span
            key={i}
            className="w-[3px] origin-bottom rounded-sm bg-gradient-to-t from-slate-900/80 to-slate-300/50"
            style={{ height: `${baseH}%` }}
            animate={
              reduce
                ? undefined
                : {
                    scaleY: [
                      0.45,
                      0.6 + ((i % 5) * 0.06),
                      0.95 + ((i % 3) * 0.04),
                      0.55,
                    ],
                  }
            }
            transition={
              reduce
                ? undefined
                : {
                    duration: 1.6 + ((i % 6) * 0.15),
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: (i * 0.04) % 0.6,
                  }
            }
          />
        );
      })}
    </div>
  );
}

function SplitTitle({
  text,
  ariaLabel,
}: {
  text: string;
  /** Screen reader: proper brand casing (e.g. Nine Worlds Apart) */
  ariaLabel: string;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  return (
    <div className="hero-title-block relative mx-auto w-full max-w-[min(100%,64rem)] px-1">
      <h1
        id="hero-title"
        className="hero-title-hd hero-title-glow relative z-10 text-center font-hero-logo text-[7.25vw] font-normal uppercase leading-[0.98] tracking-[0.06em] sm:text-6xl sm:leading-[0.96] sm:tracking-[0.072em] md:text-7xl md:tracking-[0.085em] lg:text-8xl lg:tracking-[0.095em]"
        aria-label={ariaLabel}
      >
        {words.map((word, wi) => (
          <span key={wi} className="inline-block whitespace-nowrap">
            {word.split("").map((ch, ci) => (
              <motion.span
                key={ci}
                className="inline-block text-hero-title"
                initial={reduce ? undefined : { opacity: 0, y: "0.35em", rotateX: -32 }}
                animate={reduce ? undefined : { opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.1 + (wi * 0.16 + ci * 0.035),
                  ease: [0.2, 0.65, 0.3, 1],
                }}
                style={{ transformOrigin: "50% 100%" }}
              >
                {ch}
              </motion.span>
            ))}
            {wi < words.length - 1 && (
              <span className="inline-block w-[0.38em] sm:w-[0.45em] md:w-[0.5em] lg:w-[0.55em]" aria-hidden>
                &nbsp;
              </span>
            )}
          </span>
        ))}
      </h1>

      <div
        className="mt-4 sm:mt-5"
        id="hero-lockup-sub"
        role="group"
        aria-label="Trailer music"
      >
        <p className="text-hero-sub font-sans flex items-center justify-center gap-2 text-[0.6rem] font-medium uppercase tracking-[0.38em] sm:gap-4 sm:text-xs sm:tracking-[0.42em]">
          <span
            className="h-px w-8 shrink-0 bg-gradient-to-r from-transparent to-slate-400/70 sm:min-w-8 sm:max-w-[5rem] sm:flex-1"
            aria-hidden
          />
          <span>Trailer music</span>
          <span
            className="h-px w-8 shrink-0 bg-gradient-to-l from-transparent to-slate-400/70 sm:min-w-8 sm:max-w-[5rem] sm:flex-1"
            aria-hidden
          />
        </p>
      </div>
    </div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.6, 1], [1, 0.65, 0.2]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-screen overflow-hidden"
      aria-labelledby="hero-title"
    >
      <LiveBackground />

      {/* Side rules */}
      <div className="pointer-events-none absolute inset-y-0 left-4 hidden w-px bg-gradient-to-b from-transparent via-white/8 to-transparent sm:block lg:left-8" />
      <div className="pointer-events-none absolute inset-y-0 right-4 hidden w-px bg-gradient-to-b from-transparent via-white/8 to-transparent sm:block lg:right-8" />

      {/* Cinematic HUD top bar */}
      <div className="absolute left-0 right-0 top-16 z-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between text-[10px] font-medium uppercase tracking-[0.32em] text-white/40">
          <span>EST · 2024</span>
          <span className="hidden sm:inline">50.9097° N · 1.4044° W</span>
          <span>SOUTHAMPTON · UK</span>
        </div>
      </div>

      <motion.div
        className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-4 pb-24 pt-36 sm:px-6 lg:px-8"
        style={reduce ? undefined : { y: heroY, opacity: heroOpacity }}
      >
        <motion.p
          className="mb-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.4em] text-gold/85"
          initial={reduce ? undefined : { opacity: 0, y: 8 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block h-px w-8 bg-gold/40" />
          A Cinematic Music Studio
          <span className="inline-block h-px w-8 bg-gold/40" />
        </motion.p>

        <SplitTitle text={site.brand} ariaLabel={site.brand} />

        <motion.p
          className="mt-6 max-w-2xl text-center text-base text-white/65 sm:text-lg"
          initial={reduce ? undefined : { opacity: 0, y: 10 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.55 }}
        >
          Composer-led cinematic music production by {site.founder}. Emotional
          orchestral power, modern hybrid sound design, and trailer-ready impact —
          now represented by{" "}
          <span className="text-white">Ninja Tracks</span>.
        </motion.p>

        <AmbientWaveform className="mt-12 max-w-2xl opacity-90" />

        <motion.div
          className="mt-10 flex w-full max-w-2xl flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          initial={reduce ? undefined : { opacity: 0, y: 8 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.5 }}
        >
          <MagneticButton>
            <Button asChild size="lg" className="min-w-[12rem]">
              <a href="#music" aria-label="Listen to the music">
                <Headphones className="h-4 w-4" />
                Listen to the Music
              </a>
            </Button>
          </MagneticButton>
          <MagneticButton>
            <Button asChild size="lg" variant="outline" className="min-w-[12rem]">
              <a href="#contact" aria-label="Work with us">
                <Mail className="h-4 w-4" />
                Work With Us
              </a>
            </Button>
          </MagneticButton>
          <MagneticButton>
            <Button asChild size="lg" variant="gold" className="min-w-[12rem]">
              <a href="#music" aria-label="View portfolio">
                <ListMusic className="h-4 w-4" />
                View Portfolio
              </a>
            </Button>
          </MagneticButton>
        </motion.div>

        <motion.a
          href="#about"
          className="absolute bottom-20 left-1/2 inline-flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-white/40 transition-colors hover:text-white/80"
          aria-label="Scroll to about section"
          initial={reduce ? undefined : { opacity: 0 }}
          animate={reduce ? undefined : { opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        >
          <span>Scroll</span>
          <motion.span
            className="inline-flex"
            animate={reduce ? undefined : { y: [0, 6, 0] }}
            transition={reduce ? undefined : { duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-4 w-4" aria-hidden />
          </motion.span>
        </motion.a>
      </motion.div>

      {/* Capability marquee anchored to hero base */}
      <div className="absolute inset-x-0 bottom-0 z-10 border-y border-white/5 bg-cinematic-black/40 py-3 backdrop-blur-sm">
        <Marquee items={CAPABILITIES} />
      </div>
    </section>
  );
}
