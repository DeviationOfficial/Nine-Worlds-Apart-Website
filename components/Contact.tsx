"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CalendarClock, CheckCircle2, MapPin, Mail, AlertTriangle } from "lucide-react";
import { site, projectTypes } from "@/lib/site-data";
import { SectionHeading } from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const socialPlaceholders = [
  { id: "instagram", label: "Instagram", note: "Add URL in site-data when ready" },
  { id: "youtube", label: "YouTube", note: "Add URL in site-data when ready" },
] as const;

export function Contact() {
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");
  const [projectType, setProjectType] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    if (!projectType.trim()) {
      setStatus("error");
      setMessage("Please choose a project type.");
      return;
    }
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    const body = {
      name: data.get("name"),
      email: data.get("email"),
      projectType: projectType,
      message: data.get("message"),
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        setStatus("error");
        setMessage("Something went wrong. Please email directly.");
        return;
      }
      setStatus("ok");
      setMessage("Message received. We will get back to you soon.");
      setProjectType("");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again or use email.");
    }
  }

  return (
    <section
      id="contact"
      className="relative scroll-mt-20 border-t border-white/5 py-24 sm:py-28"
      aria-labelledby="contact-heading"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(50,60,90,0.1),rgba(80,60,100,0.05),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-[1fr,1.05fr]">
          <div>
            <SectionHeading
              id="contact-heading"
              eyebrow="Contact"
              title="Start a project"
              description="Share a line about the brief, the timeline, and what you are trying to feel in the room. We reply as soon as we can."
            />

            <motion.div
              className="mt-8 rounded-sm border border-white/10 bg-cinematic-void/50 p-5 sm:p-6"
              initial={reduce ? undefined : { opacity: 0, y: 8 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex gap-3">
                  <CalendarClock
                    className="h-9 w-9 shrink-0 text-gold/85"
                    aria-hidden
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold/90">
                      Prefer to talk first?
                    </p>
                    <p className="mt-1 text-sm text-white/75">
                      Book a {site.bookingCallMinutes}-minute private call with {site.founder} for
                      inquiries — pick a time on the live calendar.
                    </p>
                  </div>
                </div>
                <Button
                  asChild
                  variant="outline"
                  className="shrink-0 border-gold/25 text-gold hover:bg-gold/10"
                >
                  <Link href="/book">Open scheduler</Link>
                </Button>
              </div>
            </motion.div>

            <motion.address
              className="mt-10 not-italic"
              initial={reduce ? undefined : { opacity: 0, y: 8 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="space-y-6">
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-white/40">
                    <Mail className="-mt-1 mr-1.5 inline h-3 w-3" /> Email
                  </p>
                  <a
                    className="mt-1 inline-block text-lg text-aurora hover:opacity-80"
                    href={`mailto:${site.contactEmail}`}
                  >
                    {site.contactEmail}
                  </a>
                </div>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-white/40">
                    <MapPin className="-mt-1 mr-1.5 inline h-3 w-3" /> Location
                  </p>
                  <p className="mt-1 text-base text-white/85">{site.location}</p>
                </div>
                <div>
                  <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-white/40">
                    Social <span className="text-white/30">(placeholders)</span>
                  </p>
                  <ul className="mt-2 space-y-1 text-sm">
                    {socialPlaceholders.map((s) => (
                      <li key={s.id} className="text-white/55">
                        <span className="text-white/40 line-through decoration-white/15">
                          {s.label}
                        </span>
                        <span className="ml-2 text-xs text-white/35">— {s.note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.address>
          </div>

          <motion.form
            className={cn(
              "relative space-y-4 overflow-hidden border border-white/10 bg-cinematic-void/70 p-6 sm:p-7",
              "frame-corners"
            )}
            onSubmit={onSubmit}
            initial={reduce ? undefined : { opacity: 0, y: 12 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -top-1 left-0 h-px w-full bg-gradient-to-r from-transparent via-accent-blue/60 to-transparent"
            />
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" required autoComplete="name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="email"
              />
            </div>
            <div className="space-y-2">
              <Label id="project-type-label" htmlFor="projectType">
                Project type
              </Label>
              <input
                type="hidden"
                name="projectType"
                value={projectType}
                readOnly
              />
              <Select value={projectType} onValueChange={setProjectType} required>
                <SelectTrigger
                  id="projectType"
                  aria-labelledby="project-type-label"
                >
                  <SelectValue placeholder="Select a project type" />
                </SelectTrigger>
                <SelectContent>
                  {projectTypes.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Tell us about the project, schedule, and references…"
              />
            </div>
            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <Button
                type="submit"
                size="lg"
                className="w-full sm:w-auto"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending…" : "Send message"}
                {status !== "sending" && <ArrowRight className="h-4 w-4" />}
              </Button>
              {message && (
                <p
                  className={cn(
                    "inline-flex items-center gap-2 text-sm",
                    status === "ok"
                      ? "text-gold"
                      : "text-amber-200/90"
                  )}
                  role="status"
                >
                  {status === "ok" ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <AlertTriangle className="h-4 w-4" />
                  )}
                  {message}
                </p>
              )}
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
