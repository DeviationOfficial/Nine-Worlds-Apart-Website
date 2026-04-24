"use client";

import {
  Wand2,
  SlidersHorizontal,
  UserRound,
  Copyright,
} from "lucide-react";
import { ServiceCard } from "@/components/ServiceCard";
import { SectionHeading } from "@/components/SectionHeading";

const services = [
  {
    title: "Custom Composition",
    body: "Bespoke scores and cues for trailers, film, games, and high-pressure sync briefs — built to picture and built to read in a mix.",
    icon: Wand2,
  },
  {
    title: "Mixing & Mastering",
    body: "Polished, loudness-aware finishing that preserves the drama: depth, width, and translation across playback systems.",
    icon: SlidersHorizontal,
  },
  {
    title: "1:1 Coaching",
    body: "Focused sessions on writing, production, and workflow. Remote, at your pace, with practical takeaways every session.",
    icon: UserRound,
    badge: "£38 / hr",
  },
  {
    title: "Sync Licensing & Publishing",
    body: "Representation through Ninja Tracks. A serious route for rightsholders, supervisors, and editors to clear cinematic work at scale.",
    icon: Copyright,
  },
] as const;

export function Services() {
  return (
    <section
      id="services"
      className="relative scroll-mt-20 border-t border-white/5 py-24 sm:py-28"
      aria-labelledby="services-heading"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_30%_10%,rgba(0,31,63,0.45),transparent_55%),radial-gradient(ellipse_60%_45%_at_80%_90%,rgba(10,37,64,0.45),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.1fr,1fr] md:items-end">
          <SectionHeading
            id="services-heading"
            eyebrow="What we do"
            title="Services at full cinematic scale"
            description="From a single cue in a final mix to a campaign-wide adaptation, the approach stays the same: clarity of intent, cinematic impact, and sound that carries weight without clutter."
          />
          <div className="hidden items-end justify-end gap-2 text-[10px] font-medium uppercase tracking-[0.3em] text-white/35 md:flex">
            <span className="inline-block h-px w-12 bg-white/15" />
            04 Capabilities
          </div>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {services.map((s, i) => (
            <ServiceCard
              key={s.title}
              index={i}
              title={s.title}
              body={s.body}
              icon={s.icon}
              badge={"badge" in s ? s.badge : undefined}
              delay={0.05 * i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
