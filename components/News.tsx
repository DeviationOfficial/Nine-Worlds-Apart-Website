"use client";

import { motion, useReducedMotion } from "framer-motion";
import { newsItems } from "@/lib/site-data";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

export function News() {
  const reduce = useReducedMotion();

  return (
    <section
      id="news"
      className="relative scroll-mt-20 border-t border-white/5 bg-cinematic-void/30 py-24 sm:py-28"
      aria-labelledby="news-heading"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_85%_15%,rgba(0,31,63,0.4),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="news-heading"
          eyebrow="News"
          title="Notes & movement"
          description="Short updates you can align with your own PR calendar. Replace copy with confirmed announcements when you ship them."
        />

        <div
          className={cn(
            "mt-12 -mx-4 flex gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0",
            "snap-x snap-mandatory sm:grid-cols-2 lg:grid-cols-4"
          )}
        >
          {newsItems.map((item, i) => (
            <motion.article
              key={item.id}
              className={cn(
                "group relative min-w-[80%] shrink-0 snap-start overflow-hidden border border-white/10 bg-cinematic-void/80 p-5",
                "transition-colors hover:border-accent-blue/35 sm:min-w-0"
              )}
              initial={reduce ? undefined : { opacity: 0, y: 10 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ delay: 0.05 * i, duration: 0.5 }}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-transparent via-accent-blue to-transparent transition-transform duration-500 group-hover:scale-x-100"
              />

              <div className="flex items-center justify-between">
                <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-gold/85">
                  {item.date}
                </p>
                <span className="font-mono text-[10px] text-white/30">
                  N0{i + 1}
                </span>
              </div>
              <h3 className="mt-3 text-base font-semibold text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-white/60">{item.summary}</p>

              <div className="hairline mt-5" />
              <p className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.28em] text-white/40">
                Field note
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
