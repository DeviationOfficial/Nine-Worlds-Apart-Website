"use client";

import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: readonly string[];
  className?: string;
  separator?: React.ReactNode;
};

/**
 * CSS-driven marquee. Doubled content for seamless loop.
 * Honours prefers-reduced-motion via `.animate-marquee` rules in globals.css.
 */
export function Marquee({ items, className, separator }: MarqueeProps) {
  const sep = separator ?? (
    <span className="mx-6 inline-block h-1 w-1 rounded-full bg-gold/60 align-middle" />
  );
  const list = [...items, ...items];

  return (
    <div
      className={cn(
        "mask-fade-x relative flex w-full overflow-hidden text-white/55",
        className
      )}
      aria-hidden
    >
      <div className="animate-marquee flex shrink-0 items-center gap-0 whitespace-nowrap will-change-transform">
        {list.map((label, i) => (
          <span key={`${label}-${i}`} className="flex items-center text-xs font-medium uppercase tracking-[0.32em]">
            <span>{label}</span>
            {sep}
          </span>
        ))}
      </div>
    </div>
  );
}
