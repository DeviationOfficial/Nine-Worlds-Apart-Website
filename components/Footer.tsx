"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { site, navItems } from "@/lib/site-data";

export function Footer() {
  const reduce = useReducedMotion();
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative overflow-hidden border-t border-white/10 bg-cinematic-black"
      role="contentinfo"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-blue/40 to-transparent"
      />

      {/* Oversized brand wordmark */}
      <div
        aria-hidden
        className="pointer-events-none mask-fade-x absolute inset-x-0 -bottom-6 z-0 select-none text-center sm:-bottom-10"
      >
        <span className="block whitespace-nowrap text-[18vw] font-semibold leading-none tracking-[-0.04em] text-white/[0.04] sm:text-[14vw]">
          {site.brand}
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr,1fr]">
          <div>
            <motion.p
              className="text-sm font-medium uppercase tracking-[0.32em] text-gold/85"
              initial={reduce ? undefined : { opacity: 0, y: 6 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              {site.brand}
            </motion.p>
            <p className="mt-2 text-base text-white/70">
              Cinematic, trailer, and sync-focused music production led by{" "}
              <span className="text-white">{site.founder}</span>.
            </p>
            <p className="mt-6 text-xs leading-relaxed text-white/45">
              {site.companyLegal}
              <br />
              Company No. {site.companyNo}
              <br />
              {site.location}
            </p>
            <a
              href={`mailto:${site.contactEmail}`}
              className="mt-5 inline-block text-sm text-accent-blue hover:text-accent-blue-alt"
            >
              {site.contactEmail}
            </a>
          </div>

          <nav aria-label="Quick links" className="md:text-right">
            <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-white/40">
              Quick links
            </p>
            <ul className="mt-3 space-y-2 text-sm text-white/65">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a className="transition-colors hover:text-white" href={item.href}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#top"
              className="mt-6 inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.32em] text-white/45 transition-colors hover:text-white"
            >
              <ArrowUp className="h-3 w-3" aria-hidden /> Back to top
            </a>
          </nav>
        </div>

        <div className="hairline mt-12" />
        <p className="mt-6 text-xs text-white/40">
          © {year} {site.brand}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
