/**
 * Booking iframe URL (Cal.com, Calendly, etc.).
 * Resolution order: `NEXT_PUBLIC_BOOKING_EMBED_URL` → `BOOKING_EMBED_URL` → `site.bookingCalendarEmbedUrl`.
 * The `/book` route is force-dynamic so server env updates apply without a rebuild.
 */

import { site } from "./site-data";

export function normalizeBookingEmbedUrl(input: string): string {
  let raw = input.trim();
  if (!raw) return raw;
  if (!/^https?:\/\//i.test(raw)) {
    raw = `https://${raw}`;
  }
  try {
    const u = new URL(raw);
    const host = u.hostname.replace(/^www\./, "");
    if (host === "cal.com") {
      if (u.searchParams.get("embed") === "true") {
        return u.toString();
      }
      const path = u.pathname.replace(/\/$/, "");
      if (path && !path.endsWith("/embed")) {
        u.pathname = `${path}/embed`;
      }
    }
    return u.toString();
  } catch {
    return input.trim();
  }
}

export function getBookingEmbedUrl(): string | null {
  const fromEnv =
    process.env.NEXT_PUBLIC_BOOKING_EMBED_URL?.trim() ||
    process.env.BOOKING_EMBED_URL?.trim();
  if (fromEnv) return normalizeBookingEmbedUrl(fromEnv);
  const fromSite = site.bookingCalendarEmbedUrl.trim();
  if (fromSite) return normalizeBookingEmbedUrl(fromSite);
  return null;
}
