"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";
import { musicTracks, type TrackCategory } from "@/lib/site-data";
import { SectionHeading } from "@/components/SectionHeading";
import { AudioPlayer } from "@/components/AudioPlayer";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const filters: TrackCategory[] = [
  "All",
  "Latest",
  "Trailers",
  "Hybrid",
  "Orchestral",
];

export function Portfolio() {
  const reduce = useReducedMotion();
  const [filter, setFilter] = useState<TrackCategory>("All");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loadError, setLoadError] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const visible = musicTracks.filter(
    (t) => filter === "All" || t.category === filter
  );

  const activeTrack = musicTracks.find((t) => t.id === activeId) ?? null;

  const tick = useCallback(() => {
    const a = audioRef.current;
    if (a) {
      setCurrentTime(a.currentTime);
      if (a.duration && !Number.isNaN(a.duration)) {
        setDuration(a.duration);
      }
    }
  }, []);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onTime = () => tick();
    const onMeta = () => {
      if (a.duration && !Number.isNaN(a.duration)) setDuration(a.duration);
    };
    const onEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };
    const onError = () => {
      setLoadError(true);
      setIsPlaying(false);
    };
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("loadedmetadata", onMeta);
    a.addEventListener("ended", onEnded);
    a.addEventListener("error", onError);
    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("loadedmetadata", onMeta);
      a.removeEventListener("ended", onEnded);
      a.removeEventListener("error", onError);
    };
  }, [tick, activeId]);

  const playTrack = (id: string) => {
    const track = musicTracks.find((t) => t.id === id);
    if (!track) return;
    const isPlaceholder = track.audioSrc.includes("REPLACE-");
    if (isPlaceholder) {
      setLoadError(true);
      setActiveId(id);
      setIsPlaying(false);
      return;
    }
    setLoadError(false);
    const a = audioRef.current;
    if (!a) return;

    if (activeId === id && a.src) {
      void a
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          setLoadError(true);
          setIsPlaying(false);
        });
      return;
    }

    setActiveId(id);
    a.src = track.audioSrc;
    a.currentTime = 0;
    setIsPlaying(true);
    void a.play().catch(() => {
      setLoadError(true);
      setIsPlaying(false);
    });
  };

  const pauseTrack = (id: string) => {
    if (activeId !== id) return;
    const a = audioRef.current;
    a?.pause();
    setIsPlaying(false);
  };

  const seek = (id: string, ratio: number) => {
    if (activeId !== id) return;
    const a = audioRef.current;
    if (a && duration > 0) {
      a.currentTime = ratio * duration;
      setCurrentTime(a.currentTime);
    }
  };

  return (
    <section
      id="music"
      className="relative scroll-mt-20 border-t border-white/5 bg-cinematic-void/30 py-24 sm:py-28"
      aria-labelledby="music-heading"
    >
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_15%_85%,rgba(0,31,63,0.45),transparent_55%)]"
      />
      <audio ref={audioRef} className="sr-only" preload="metadata" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="music-heading"
          eyebrow="Music"
          title="Portfolio & highlights"
          description="Filter by character: trailer impact, hybrid modernism, or orchestral weight. Add your own masters under public/ to enable playback here."
        />

        <div
          className="mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter music by category"
        >
          {filters.map((f) => {
            const count =
              f === "All"
                ? musicTracks.length
                : musicTracks.filter((t) => t.category === f).length;
            const isActive = filter === f;
            return (
              <Button
                key={f}
                type="button"
                role="tab"
                aria-selected={isActive}
                size="sm"
                variant={isActive ? "default" : "ghost"}
                className={cn(
                  "rounded-sm tracking-wide",
                  isActive && "ring-1 ring-accent-blue/40"
                )}
                onClick={() => setFilter(f)}
              >
                <span>{f}</span>
                <span className="ml-2 text-[10px] text-white/40">{count}</span>
              </Button>
            );
          })}
        </div>

        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          <AnimatePresence initial={false}>
            {visible.map((track, i) => {
              const isMissing = track.audioSrc.includes("REPLACE-");
              const isCurrent = activeId === track.id;
              return (
                <motion.li
                  key={track.id}
                  layout
                  className={cn(
                    "group relative flex flex-col overflow-hidden border bg-cinematic-void/70 p-4 transition-colors sm:p-5",
                    isCurrent && isPlaying
                      ? "border-accent-blue/45"
                      : "border-white/10 hover:border-white/25"
                  )}
                  initial={reduce ? undefined : { opacity: 0, y: 12 }}
                  animate={reduce ? undefined : { opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                  transition={{ delay: 0.04 * (i % 4), duration: 0.4 }}
                >
                  {/* Active glow rim */}
                  {isCurrent && isPlaying && (
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(50,70,110,0.4),0_0_28px_rgba(90,70,120,0.2)]"
                    />
                  )}
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <div className="relative aspect-square w-full shrink-0 overflow-hidden border border-white/10 sm:w-32">
                      <Image
                        src={track.artworkSrc}
                        alt=""
                        fill
                        className={cn(
                          "object-cover transition-transform duration-700",
                          !reduce && "group-hover:scale-105"
                        )}
                        sizes="(min-width: 640px) 8rem, 100vw"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-cinematic-black/70 via-cinematic-black/10 to-transparent" />
                      <button
                        type="button"
                        onClick={() =>
                          isCurrent && isPlaying
                            ? pauseTrack(track.id)
                            : playTrack(track.id)
                        }
                        disabled={isMissing}
                        aria-label={
                          isMissing
                            ? "Add audio file to play"
                            : isCurrent && isPlaying
                              ? `Pause ${track.title}`
                              : `Play ${track.title}`
                        }
                        className={cn(
                          "absolute inset-0 flex items-center justify-center text-white transition-opacity",
                          "bg-cinematic-black/40 opacity-0 hover:bg-cinematic-black/55",
                          "group-hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-100 disabled:bg-cinematic-black/55",
                          isCurrent && "opacity-100"
                        )}
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-cinematic-void/70 backdrop-blur">
                          {isCurrent && isPlaying ? (
                            <Pause className="h-4 w-4" />
                          ) : (
                            <Play className="h-4 w-4" />
                          )}
                        </span>
                      </button>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-gold/85">
                          {track.category}
                        </p>
                        <p className="font-mono text-[10px] text-white/35">
                          0{i + 1}
                        </p>
                      </div>
                      <h3 className="mt-2 text-lg font-semibold text-white">
                        {track.title}
                      </h3>
                      <p className="mt-1 text-sm text-white/55">
                        {track.mood}
                      </p>
                      <p className="mt-1 text-xs text-white/35">
                        Display duration · {track.duration}
                      </p>
                      {isMissing && (
                        <p className="mt-2 text-xs text-white/40">
                          Placeholder: drop an MP3 at the path in{" "}
                          <code className="text-white/65">site-data.ts</code> to
                          enable this player.
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="mt-4">
                    <AudioPlayer
                      trackId={track.id}
                      isActive={isCurrent}
                      isPlaying={isPlaying && isCurrent}
                      isMissingFile={isMissing}
                      loadError={loadError && isCurrent}
                      currentTime={isCurrent ? currentTime : 0}
                      duration={isCurrent ? duration : 0}
                      onPlay={playTrack}
                      onPause={pauseTrack}
                      onSeek={seek}
                    />
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>

      {/* Sticky now-playing bar */}
      <AnimatePresence>
        {activeTrack && isPlaying && (
          <motion.div
            key="now-playing"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-cinematic-black/85 backdrop-blur-md"
            role="status"
            aria-live="polite"
          >
            <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
              <div className="relative h-10 w-10 shrink-0 overflow-hidden border border-white/15">
                <Image
                  src={activeTrack.artworkSrc}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] uppercase tracking-[0.3em] text-gold/85">
                  Now playing · {activeTrack.category}
                </p>
                <p className="truncate text-sm font-medium text-white">
                  {activeTrack.title}
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => pauseTrack(activeTrack.id)}
              >
                <Pause className="h-3.5 w-3.5" /> Pause
              </Button>
            </div>
            <div className="h-px w-full bg-white/5">
              <div
                className="h-px bg-gradient-to-r from-cinematic-navy-ink to-accent-blue"
                style={{
                  width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%`,
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
