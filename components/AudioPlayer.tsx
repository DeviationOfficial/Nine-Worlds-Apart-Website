"use client";

import { Pause, Play, AlertCircle } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type AudioPlayerProps = {
  trackId: string;
  isActive: boolean;
  isPlaying: boolean;
  isMissingFile?: boolean;
  loadError?: boolean;
  currentTime: number;
  duration: number;
  onPlay: (trackId: string) => void;
  onPause: (trackId: string) => void;
  onSeek: (trackId: string, ratio: number) => void;
};

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function WaveformPlaceholder({
  isPlaying,
  className,
}: {
  isPlaying: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <div
      className={cn(
        "flex h-10 w-full min-w-0 max-w-md items-end gap-0.5 rounded-sm border border-white/10 bg-cinematic-void/60 p-1.5",
        className
      )}
      aria-hidden
    >
      {Array.from({ length: 36 }).map((_, i) => {
        const baseH = 12 + (i * 2) % 32;
        return (
          <motion.div
            key={i}
            className="flex-1 min-w-0.5 max-w-1.5 origin-bottom rounded-sm bg-gradient-to-t from-cinematic-navy-ink/80 to-accent-blue/40"
            style={{ height: `${baseH}%` }}
            animate={
              isPlaying && !reduce
                ? { scaleY: [0.45, 0.9 + (i % 5) * 0.04, 0.45] }
                : { scaleY: 1 }
            }
            transition={
              isPlaying && !reduce
                ? {
                    duration: 0.5 + (i % 4) * 0.1,
                    repeat: Infinity,
                    delay: (i * 0.04) % 0.2,
                    ease: "easeInOut",
                  }
                : { duration: 0 }
            }
          />
        );
      })}
    </div>
  );
}

export function AudioPlayer({
  trackId,
  isActive,
  isPlaying,
  isMissingFile,
  loadError,
  currentTime,
  duration,
  onPlay,
  onPause,
  onSeek,
}: AudioPlayerProps) {
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;
  const disabled = isMissingFile || false;

  return (
    <div className="space-y-2" data-track-player={trackId}>
      {loadError && (
        <p className="flex items-center gap-2 text-xs text-amber-200/90">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden />
          Could not load audio. Add a file to match <code>audioSrc</code> in{" "}
          <code>site-data</code>.
        </p>
      )}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        <div className="shrink-0">
          {isPlaying && !disabled ? (
            <Button
              type="button"
              size="icon"
              className="h-10 w-10 rounded-sm"
              onClick={() => onPause(trackId)}
              aria-label="Pause"
            >
              <Pause className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              type="button"
              size="icon"
              className="h-10 w-10 rounded-sm"
              onClick={() => onPlay(trackId)}
              disabled={disabled}
              aria-label={disabled ? "Add audio file to play" : "Play"}
            >
              <Play className="h-4 w-4" />
            </Button>
          )}
        </div>
        <WaveformPlaceholder
          isPlaying={isActive && isPlaying && !disabled}
          className="flex-1"
        />
      </div>
      <div
        className="flex w-full max-w-md items-center gap-2 text-xs text-white/50"
        role="group"
        aria-label="Playback progress"
      >
        <span className="tabular-nums w-8 shrink-0">
          {isActive ? formatTime(currentTime) : "0:00"}
        </span>
        <div
          className={cn(
            "group relative h-1.5 flex-1 cursor-pointer overflow-hidden rounded-full bg-white/10",
            (disabled || !isActive) && "pointer-events-none opacity-50"
          )}
          onClick={(e) => {
            if (disabled) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const ratio = (e.clientX - rect.left) / rect.width;
            onSeek(trackId, Math.min(1, Math.max(0, ratio)));
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
            }
          }}
        >
          <div
            className="h-full w-full max-w-full rounded-full bg-gradient-to-r from-cinematic-navy-ink/80 to-accent-blue"
            style={{ width: `${isActive ? progress : 0}%` }}
            aria-hidden
          />
        </div>
        <span className="tabular-nums w-8 text-right">
          {isActive && duration > 0 ? formatTime(duration) : "—"}
        </span>
      </div>
    </div>
  );
}
