"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { site, navItems } from "@/lib/site-data";
import { MobileMenu } from "@/components/MobileMenu";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function BrandMark({ animate = true }: { animate?: boolean }) {
  const reduce = useReducedMotion();
  const live = animate && !reduce;
  return (
    <span
      aria-hidden
      className="relative inline-flex h-6 w-6 items-center justify-center"
    >
      <span className="absolute inset-0 rounded-full border border-accent-blue/40" />
      <motion.span
        className="absolute inset-1.5 rounded-full bg-gradient-to-tr from-accent-blue/70 to-gold/60"
        animate={live ? { scale: [1, 1.18, 1], opacity: [0.7, 1, 0.7] } : undefined}
        transition={live ? { duration: 4, ease: "easeInOut", repeat: Infinity } : undefined}
      />
      <motion.span
        className="absolute inset-0 rounded-full"
        style={{ boxShadow: "0 0 16px rgba(80,60,100,0.4)" }}
        animate={live ? { opacity: [0.35, 0.8, 0.35] } : undefined}
        transition={live ? { duration: 4, ease: "easeInOut", repeat: Infinity } : undefined}
      />
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const ids = navItems
      .map((n) => n.href)
      .filter((h) => h.startsWith("#"))
      .map((h) => h.replace("#", ""));
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-cinematic-void/70 shadow-[0_1px_0_0_rgba(50,60,90,0.2)] backdrop-blur-md"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/#top"
          className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white sm:text-base"
        >
          <BrandMark />
          <span className="bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent">
            {site.brand}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navItems.map((item) => {
            const hashActive = item.href.startsWith("#") && active === item.href;
            const routeActive = item.href.startsWith("/") && pathname === item.href;
            const isActive = hashActive || routeActive;
            const className = cn(
              "group relative rounded-sm px-3 py-2 text-sm font-medium transition-colors",
              isActive ? "text-white" : "text-white/65 hover:text-white"
            );
            const underline = (
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gradient-to-r from-accent-blue to-gold transition-transform duration-300 group-hover:scale-x-100",
                  isActive && "scale-x-100"
                )}
              />
            );
            if (item.href.startsWith("/")) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={routeActive ? "page" : undefined}
                  className={className}
                >
                  <span className="relative">
                    {item.label}
                    {underline}
                  </span>
                </Link>
              );
            }
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={hashActive ? "page" : undefined}
                className={className}
              >
                <span className="relative">
                  {item.label}
                  {underline}
                </span>
              </a>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Button asChild size="sm" variant="gold">
            <Link href="/#contact" className="font-medium">
              Work With Us
            </Link>
          </Button>
        </div>

        <MobileMenu scrolled={scrolled} className="md:hidden" />
      </div>
    </header>
  );
}
