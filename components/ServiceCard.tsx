"use client";

import { type LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { TiltCard } from "@/components/TiltCard";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  index: number;
  title: string;
  body: string;
  icon: LucideIcon;
  badge?: string;
  delay?: number;
};

export function ServiceCard({
  index,
  title,
  body,
  icon: Icon,
  badge,
  delay = 0,
}: ServiceCardProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? undefined : { opacity: 0, y: 14 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5%" }}
      transition={{ delay, duration: 0.55 }}
    >
      <TiltCard
        className="h-full"
        max={5}
        glare={0.14}
      >
        <article
          className={cn(
            "group relative flex h-full flex-col overflow-hidden border border-white/10 bg-cinematic-void/70 p-6",
            "shadow-[inset_0_1px_0_0_rgba(45,60,95,0.12)] transition-colors duration-300 hover:border-accent-blue/40"
          )}
        >
          {/* Index */}
          <span className="absolute right-5 top-5 font-mono text-[10px] tracking-widest text-white/30">
            0{index + 1} / 04
          </span>

          {/* Bottom edge glow on hover */}
          <span
            aria-hidden
            className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-transparent via-accent-blue to-transparent transition-transform duration-500 group-hover:scale-x-100"
          />

          <div className="relative flex h-12 w-12 items-center justify-center rounded-sm border border-gold/25 bg-cinematic-navy-deep/40 text-gold/95 transition-colors group-hover:border-gold/55 group-hover:text-gold">
            <Icon className="h-5 w-5" aria-hidden />
            <span
              aria-hidden
              className="absolute inset-0 rounded-sm shadow-[0_0_18px_rgba(212,175,119,0.15)] transition-opacity duration-300 group-hover:opacity-100"
            />
          </div>

          <h3 className="mt-5 text-lg font-semibold text-white">
            {title}
            {badge && (
              <span className="ml-2 inline-block rounded-sm border border-gold/30 bg-gold/5 px-1.5 py-px align-middle text-[10px] font-medium uppercase tracking-widest text-gold/90">
                {badge}
              </span>
            )}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-white/65">{body}</p>

          <span
            aria-hidden
            className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.28em] text-white/40 transition-colors group-hover:text-accent-blue"
          >
            Enquire
            <span className="inline-block h-px w-6 bg-current transition-all duration-300 group-hover:w-10" />
          </span>
        </article>
      </TiltCard>
    </motion.div>
  );
}
