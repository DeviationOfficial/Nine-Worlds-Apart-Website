"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { site, navItems } from "@/lib/site-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type MobileMenuProps = {
  className?: string;
  scrolled: boolean;
};

export function MobileMenu({ className, scrolled }: MobileMenuProps) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  return (
    <div className={cn("md:hidden", className)}>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className={cn(
              "h-10 w-10",
              scrolled ? "text-white" : "text-white/90"
            )}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" aria-hidden />
          </Button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" />
          <Dialog.Content
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col border-l border-white/10 bg-cinematic-void/95 p-6 shadow-2xl outline-none"
            aria-describedby={undefined}
          >
            <div className="mb-6 flex items-center justify-between">
              <Dialog.Title className="text-lg font-semibold tracking-tight text-white">
                {site.brand}
              </Dialog.Title>
              <Dialog.Close asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" aria-hidden />
                </Button>
              </Dialog.Close>
            </div>
            <nav aria-label="Primary">
              <ul className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const routeActive = item.href.startsWith("/") && pathname === item.href;
                  const linkClass =
                    "block rounded-sm px-3 py-2.5 text-sm font-medium transition-colors hover:bg-white/5 hover:text-white";
                  return (
                    <li key={item.href}>
                      {item.href.startsWith("/") ? (
                        <Link
                          href={item.href}
                          className={cn(
                            linkClass,
                            routeActive ? "text-white" : "text-white/80"
                          )}
                          aria-current={routeActive ? "page" : undefined}
                          onClick={() => setOpen(false)}
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <a
                          href={item.href}
                          className={cn(linkClass, "text-white/80")}
                          onClick={() => setOpen(false)}
                        >
                          {item.label}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
            <div className="mt-8">
              <Button asChild className="w-full" variant="gold">
                <Link href="/#contact" onClick={() => setOpen(false)}>
                  Work With Us
                </Link>
              </Button>
            </div>
            <p className="mt-auto text-xs text-white/40">
              {site.contactEmail}
            </p>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
