"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarClock, ExternalLink } from "lucide-react";
import Link from "next/link";
import { site } from "@/lib/site-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type BookingEmbedProps = {
  embedUrl: string | null;
};

export function BookingEmbed({ embedUrl }: BookingEmbedProps) {
  const reduce = useReducedMotion();
  const [loaded, setLoaded] = useState(false);

  if (!embedUrl) {
    return (
      <motion.div
        className={cn(
          "relative overflow-hidden border border-white/10 bg-cinematic-void/70 p-8 sm:p-10",
          "frame-corners"
        )}
        initial={reduce ? undefined : { opacity: 0, y: 10 }}
        animate={reduce ? undefined : { opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute -top-1 left-0 h-px w-full bg-gradient-to-r from-transparent via-accent-blue/50 to-transparent"
        />
        <div className="flex flex-col items-center text-center">
          <CalendarClock className="h-10 w-10 text-gold/80" aria-hidden />
          <h3 className="mt-4 text-lg font-semibold text-white">Scheduling is almost ready</h3>
          <p className="mt-2 max-w-md text-sm text-white/60">
            Add your Cal.com or Calendly iframe URL to{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-white/85">
              NEXT_PUBLIC_BOOKING_EMBED_URL
            </code>{" "}
            or{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-white/85">
              BOOKING_EMBED_URL
            </code>{" "}
            in <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">.env.local</code>, or set{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-white/85">
              bookingCalendarEmbedUrl
            </code>{" "}
            in <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">lib/site-data.ts</code>.
            In your scheduler dashboard, set the host / notification email to{" "}
            <span className="text-white/80">{site.contactEmail}</span>.
          </p>
          <Button asChild variant="gold" className="mt-6">
            <a href={`mailto:${site.contactEmail}`}>Email {site.founder}</a>
          </Button>
          <Button asChild variant="outline" className="mt-3">
            <Link href="/#contact">Back to contact form</Link>
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      className={cn(
        "relative overflow-hidden rounded-sm border border-white/10 bg-cinematic-void/80 shadow-[0_0_0_1px_rgba(45,60,95,0.15)]"
      )}
      initial={reduce ? undefined : { opacity: 0, y: 12 }}
      animate={reduce ? undefined : { opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -top-px left-0 z-10 h-px w-full bg-gradient-to-r from-transparent via-accent-blue/55 to-transparent"
      />
      <div className="relative aspect-[4/5] min-h-[560px] w-full sm:aspect-auto sm:min-h-[640px] md:min-h-[720px]">
        {!loaded && (
          <div
            className="absolute inset-0 z-[1] flex flex-col items-center justify-center gap-3 bg-cinematic-black/90"
            aria-hidden
          >
            <div className="h-9 w-9 animate-spin rounded-full border-2 border-white/15 border-t-gold/70" />
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-white/45">
              Loading calendar
            </p>
          </div>
        )}
        <iframe
          title={`Book a ${site.bookingCallMinutes}-minute call with ${site.founder}`}
          src={embedUrl}
          className="absolute inset-0 h-full w-full border-0 bg-white"
          loading="lazy"
          allow="camera; microphone; payment; clipboard-write"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setLoaded(true)}
        />
      </div>
      <p className="border-t border-white/5 px-4 py-3 text-center text-[11px] text-white/40">
        Secure booking via your calendar provider — we receive confirmations at{" "}
        <a
          className="text-accent-blue hover:text-accent-blue-alt"
          href={`mailto:${site.contactEmail}`}
        >
          {site.contactEmail}
        </a>
        .{" "}
        <a
          className="inline-flex items-center gap-1 text-accent-blue hover:text-accent-blue-alt"
          href={embedUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in new tab
          <ExternalLink className="h-3 w-3" aria-hidden />
        </a>
      </p>
    </motion.div>
  );
}
