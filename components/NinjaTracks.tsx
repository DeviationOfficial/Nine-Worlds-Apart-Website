"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { site } from "@/lib/site-data";
import { SectionHeading } from "@/components/SectionHeading";

export function NinjaTracks() {
  const reduce = useReducedMotion();

  return (
    <section
      id="ninja-tracks"
      className="relative scroll-mt-20 border-t border-white/5 py-24 sm:py-28"
      aria-labelledby="ninja-heading"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_50%,rgba(212,175,119,0.06),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1fr,0.95fr] md:items-center">
          <SectionHeading
            id="ninja-heading"
            eyebrow="Representation"
            title="Ninja Tracks"
            description="A dedicated route for music supervisors, editors, and rights partners to find and clear cinematic, trailer-ready work at professional standard."
          />

          <motion.div
            className="relative overflow-hidden border border-white/10 bg-cinematic-navy-deep/35 p-8 frame-corners"
            initial={reduce ? undefined : { opacity: 0, y: 12 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-8%" }}
            transition={{ duration: 0.55 }}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -top-1 left-0 h-px w-full bg-gradient-to-r from-transparent via-accent-blue/60 to-transparent"
            />

            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 items-center gap-1.5 rounded-sm border border-gold/30 bg-gold/5 px-2 text-[10px] font-medium uppercase tracking-[0.28em] text-gold/95">
                <ShieldCheck className="h-3 w-3" aria-hidden /> Official Sync Rep
              </span>
            </div>

            <p className="mt-5 text-lg font-medium leading-relaxed text-white/90">
              {site.founder} is represented for sync and licensing by{" "}
              <span className="text-aurora">Ninja Tracks</span> — a known name
              in the trailer and production-music world.
            </p>
            <p className="mt-3 text-sm text-white/55">
              This relationship is the official channel for library
              placement-related conversations for his work, keeping clearance
              and contact paths clear and consistent.
            </p>
            <p className="mt-3 text-xs text-white/40">
              For logos and press assets, use only materials supplied by Ninja
              Tracks or your direct contact there — this site uses text-based
              branding in line with that guidance.
            </p>

            <a
              href={site.ninjaTracksUrl}
              target="_blank"
              rel="noreferrer"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent-blue transition-colors hover:text-accent-blue-alt"
            >
              Visit Ninja Tracks
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
