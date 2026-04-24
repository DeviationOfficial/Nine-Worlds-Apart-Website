import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { LiveBackground } from "@/components/LiveBackground";
import { SectionHeading } from "@/components/SectionHeading";
import { BookingEmbed } from "@/components/BookingEmbed";
import { getBookingEmbedUrl } from "@/lib/booking";
import { site } from "@/lib/site-data";

/** Read booking embed from env / site-data on each request so production URL changes apply without rebuild. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Book a call",
  description: `Schedule a ${site.bookingCallMinutes}-minute private call with ${site.founder} for inquiries about ${site.brand}. Bookings are received at ${site.contactEmail}.`,
  openGraph: {
    title: `Book a call | ${site.brand}`,
    description: `Schedule a ${site.bookingCallMinutes}-minute private call for inquiries.`,
  },
};

export default function BookPage() {
  const embedUrl = getBookingEmbedUrl();

  return (
    <main className="relative min-h-dvh bg-cinematic-black text-white">
      <div className="pointer-events-none fixed inset-0 z-0">
        <LiveBackground variant="subtle" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 pb-20 pt-24 sm:px-6 lg:px-8">
        <SectionHeading
          id="book-heading"
          align="center"
          eyebrow="Scheduling"
          title="Book a private call"
          description={`Choose a time for a ${site.bookingCallMinutes}-minute video or phone call with ${site.founder}. Ideal for questions about collaboration, licensing, coaching, or anything you would rather talk through than type. New bookings are delivered to ${site.contactEmail} — use that address as the host calendar email in Cal.com or Calendly so nothing is missed.`}
          className="mx-auto"
        />
        <div className="mt-12">
          <BookingEmbed embedUrl={embedUrl} />
        </div>
      </div>

      <Footer />
    </main>
  );
}
