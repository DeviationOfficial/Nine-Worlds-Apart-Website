export const site = {
  brand: "Nine Worlds Apart",
  companyLegal: "NINE WORLDS APART LIMITED",
  companyNo: "16533389",
  location: "Southampton, United Kingdom",
  contactEmail: "info@nineworldsapart.com",
  founder: "Samuel Antony",
  founderFull: "Samuel Antony Monks",
  /** Private discovery call length (copy + accessibility). */
  bookingCallMinutes: 30,
  /**
   * Optional iframe `src` for `/book` (Cal.com Share → Embed, Calendly inline, etc.).
   * Overrides nothing — use this OR set `NEXT_PUBLIC_BOOKING_EMBED_URL` / `BOOKING_EMBED_URL` in the environment.
   */
  bookingCalendarEmbedUrl: "",
  /** Public site for the representation partner — update if your contact provides a different URL. */
  ninjaTracksUrl: "https://ninjatracks.com",
} as const;

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Music", href: "#music" },
  { label: "Ninja Tracks", href: "#ninja-tracks" },
  { label: "News", href: "#news" },
  { label: "Book a call", href: "/book" },
  { label: "Contact", href: "#contact" },
] as const;

export type TrackCategory =
  | "All"
  | "Latest"
  | "Trailers"
  | "Hybrid"
  | "Orchestral";

export type MusicTrack = {
  id: string;
  title: string;
  category: Exclude<TrackCategory, "All">;
  duration: string;
  mood: string;
  /** @example "/placeholders/your-track-title.mp3" */
  audioSrc: string;
  /** Placeholder @/public path — replace with real artwork */
  artworkSrc: string;
};

/**
 * Placeholder track list. Replace `audioSrc` and `artworkSrc` with production assets in `public/`.
 */
export const musicTracks: MusicTrack[] = [
  {
    id: "ashes-of-tomorrow",
    title: "Ashes of Tomorrow",
    category: "Latest",
    duration: "2:34",
    mood: "Epic, reflective, building",
    audioSrc: "/placeholders/REPLACE-ashes-of-tomorrow.mp3",
    artworkSrc: "/placeholders/artwork-placeholder.svg",
  },
  {
    id: "unbreakable",
    title: "Unbreakable",
    category: "Trailers",
    duration: "2:18",
    mood: "Defiant, heroic, punchy",
    audioSrc: "/placeholders/REPLACE-unbreakable.mp3",
    artworkSrc: "/placeholders/artwork-placeholder.svg",
  },
  {
    id: "limits",
    title: "Limits",
    category: "Hybrid",
    duration: "2:05",
    mood: "Tense, modern, driving",
    audioSrc: "/placeholders/REPLACE-limits.mp3",
    artworkSrc: "/placeholders/artwork-placeholder.svg",
  },
  {
    id: "worlds-apart",
    title: "Worlds Apart",
    category: "Orchestral",
    duration: "2:48",
    mood: "Cinematic, emotional, vast",
    audioSrc: "/placeholders/REPLACE-worlds-apart.mp3",
    artworkSrc: "/placeholders/artwork-placeholder.svg",
  },
  {
    id: "signal-fire",
    title: "Signal Fire",
    category: "Hybrid",
    duration: "2:22",
    mood: "Urgent, pulsing, widescreen",
    audioSrc: "/placeholders/REPLACE-signal-fire.mp3",
    artworkSrc: "/placeholders/artwork-placeholder.svg",
  },
  {
    id: "the-final-horizon",
    title: "The Final Horizon",
    category: "Trailers",
    duration: "3:01",
    mood: "Climactic, vast, emotional",
    audioSrc: "/placeholders/REPLACE-the-final-horizon.mp3",
    artworkSrc: "/placeholders/artwork-placeholder.svg",
  },
];

export const newsItems = [
  {
    id: "ninja-tracks",
    title: "Joined Ninja Tracks",
    summary:
      "Samuel Antony is now represented for sync and licensing by Ninja Tracks.",
    date: "2024",
  },
  {
    id: "ashes-release",
    title: "Ashes of Tomorrow",
    summary: "A new cinematic cue highlighted in the music section — replace with your release copy when available.",
    date: "2024",
  },
  {
    id: "hybrid-collection",
    title: "Hybrid collection in development",
    summary: "A focused hybrid-orchestral body of work is in production — update this line when you announce it.",
    date: "Ongoing",
  },
  {
    id: "coaching",
    title: "1:1 coaching",
    summary: "Remote composition and production coaching is available. See Services for the current hourly rate.",
    date: "Open",
  },
] as const;

export const projectTypes = [
  "Trailer Music",
  "Film Score",
  "Game Music",
  "Advertising",
  "Mixing & Mastering",
  "Coaching",
  "Sync/Licensing",
  "Other",
] as const;
