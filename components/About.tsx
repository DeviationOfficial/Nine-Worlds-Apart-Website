"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { site } from "@/lib/site-data";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

const TAGS = [
  "Cinematic",
  "Trailer",
  "Hybrid Orchestral",
  "Sync",
  "Composition",
  "Production",
  "Mixing",
  "Coaching",
] as const;

const STATS = [
  { kpi: "UK", label: "Based in Southampton" },
  { kpi: "Sync", label: "Repped by Ninja Tracks" },
  { kpi: "1:1", label: "Coaching available" },
] as const;

export function About() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yImg = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 30, reduce ? 0 : -30]);
  const yQuote = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 20, reduce ? 0 : -20]);

  return (
    <section
      id="about"
      className="relative scroll-mt-20 border-t border-white/5 bg-cinematic-void/40 py-24 sm:py-28"
      aria-labelledby="about-heading"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_85%_15%,rgba(50,60,90,0.1),rgba(80,60,100,0.05),transparent_55%)]"
      />
      <div ref={ref} className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1fr,1.1fr] md:items-center">
          <SectionHeading
            id="about-heading"
            title="A composer-led cinematic production house"
            description={`${site.brand} is based in ${site.location}. Work is built around a clear, intentional craft: big-screen drama, human emotion, and a hybrid palette that can move from the intimate to the overwhelming in a single cue.`}
            eyebrow="About"
          />
          <motion.div
            className="space-y-5 text-base text-white/70"
            initial={reduce ? undefined : { opacity: 0, y: 10 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 0.55 }}
          >
            <p>
              {site.founder} leads the studio: composition, production, and
              project direction. The through-line is not noise for its own sake
              — it is music that reads in the room, in the cut, and on a trailer
              timeline.
            </p>
            <p>
              For sync and library representation, {site.founder} is represented
              by Ninja Tracks — a point of contact for music supervisors and
              rights holders seeking cinematic, high-impact work.
            </p>
            <ul className="flex flex-wrap gap-2 pt-2">
              {TAGS.map((t) => (
                <li
                  key={t}
                  className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-white/65 backdrop-blur"
                >
                  {t}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {/* Parallax framed image */}
          <motion.div
            className="relative"
            initial={reduce ? undefined : { opacity: 0, y: 14 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05, duration: 0.55 }}
          >
            <div className="frame-corners overflow-hidden border border-white/10 bg-cinematic-void/80 shadow-[0_0_0_1px_rgba(45,60,95,0.12)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <motion.div
                  className="absolute inset-0"
                  style={reduce ? undefined : { y: yImg, scale: 1.1 }}
                >
                  {/* TODO: replace with approved portrait/hero image; update alt text */}
                  <Image
                    src="/placeholders/artwork-placeholder.svg"
                    alt="Placeholder: replace with composer or studio photography"
                    fill
                    className="object-cover opacity-85"
                    sizes="(min-width: 768px) 50vw, 100vw"
                    priority={false}
                  />
                </motion.div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cinematic-black/85 via-cinematic-black/10 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4">
                  <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-white/55">
                    Studio · Southampton, UK
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.blockquote
            className={cn(
              "relative flex flex-col justify-center overflow-hidden border border-white/10 bg-cinematic-navy-deep/40 p-8"
            )}
            style={reduce ? undefined : { y: yQuote }}
            initial={reduce ? undefined : { opacity: 0, y: 14 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.12, duration: 0.55 }}
          >
            <span aria-hidden className="absolute left-4 top-3 text-6xl font-serif leading-none text-gold/15">“</span>
            <p className="relative text-lg font-medium leading-relaxed text-white/90 sm:text-xl">
              Cinematic, trailer-facing music is not a volume business — it is a
              precision craft. Every cue has to support picture, and every
              decision in the room has to earn its place.
            </p>
            <footer className="relative mt-5 text-sm text-gold/90">— {site.founder}</footer>

            <div className="relative mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-6">
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="text-base font-semibold text-white">{s.kpi}</p>
                  <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.2em] text-white/45">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}
