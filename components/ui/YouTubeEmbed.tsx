"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Maximize, Minimize, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";

/**
 * One YouTube video, played here and nowhere else.
 *
 * YouTube's own player is full of ways off the site: the title and logo link
 * to YouTube, pausing shows a "More videos" panel, and the end screen
 * suggests other videos. So the player runs with its controls switched off
 * and can't be clicked at all; the visitor only ever touches our controls
 * (play/pause, progress, sound, full screen), driven through YouTube's
 * IFrame API. Whenever the video is paused or finished, our own cover sits
 * over it, so YouTube's suggestions never show.
 *
 * Nothing is loaded from YouTube until someone presses play, and the player
 * comes from youtube-nocookie.com (privacy-enhanced mode).
 */

type YTPlayer = {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  getCurrentTime(): number;
  getDuration(): number;
  mute(): void;
  unMute(): void;
  destroy(): void;
};

type YTNamespace = {
  Player: new (
    element: HTMLElement,
    options: {
      host: string;
      videoId: string;
      width: string;
      height: string;
      playerVars: Record<string, number | string>;
      events: {
        onReady: (event: { target: YTPlayer }) => void;
        onStateChange: (event: { data: number; target: YTPlayer }) => void;
      };
    }
  ) => YTPlayer;
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiReady: Promise<YTNamespace> | null = null;
function loadYouTubeApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!apiReady) {
    apiReady = new Promise((resolve) => {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previous?.();
        resolve(window.YT as YTNamespace);
      };
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      document.head.appendChild(script);
    });
  }
  return apiReady;
}

type Status = "idle" | "loading" | "playing" | "paused" | "ended";

function clock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function YouTubeEmbed({ id, title }: { id: string; title: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [canFullscreen, setCanFullscreen] = useState(false);

  useEffect(() => {
    setCanFullscreen(Boolean(document.fullscreenEnabled));
    const onChange = () => setFullscreen(document.fullscreenElement === frameRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      playerRef.current?.destroy();
    };
  }, []);

  // Keep the progress bar moving while the video plays.
  useEffect(() => {
    if (status !== "playing") return;
    const timer = setInterval(() => {
      const player = playerRef.current;
      if (!player) return;
      setTime(player.getCurrentTime());
      setDuration(player.getDuration());
    }, 250);
    return () => clearInterval(timer);
  }, [status]);

  const start = useCallback(async () => {
    if (playerRef.current) {
      playerRef.current.playVideo();
      return;
    }
    setStatus("loading");
    const YT = await loadYouTubeApi();
    if (!mountRef.current) return;
    playerRef.current = new YT.Player(mountRef.current, {
      host: "https://www.youtube-nocookie.com",
      videoId: id,
      width: "100%",
      height: "100%",
      playerVars: {
        autoplay: 1,
        controls: 0,
        disablekb: 1,
        fs: 0,
        iv_load_policy: 3,
        playsinline: 1,
        rel: 0,
      },
      events: {
        onReady: (event) => {
          setDuration(event.target.getDuration());
          event.target.playVideo();
        },
        onStateChange: (event) => {
          // 1 playing, 2 paused, 0 ended, 3 buffering, -1/5 not started.
          if (event.data === 1) setStatus("playing");
          else if (event.data === 0) setStatus("ended");
          else if (event.data === 2 || event.data === -1 || event.data === 5) setStatus("paused");
        },
      },
    });
  }, [id]);

  const pause = () => playerRef.current?.pauseVideo();

  const restart = () => {
    playerRef.current?.seekTo(0, true);
    playerRef.current?.playVideo();
  };

  const toggleMute = () => {
    if (!playerRef.current) return;
    if (muted) playerRef.current.unMute();
    else playerRef.current.mute();
    setMuted(!muted);
  };

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else frameRef.current?.requestFullscreen();
  };

  const seek = (value: number) => {
    playerRef.current?.seekTo(value, true);
    setTime(value);
  };

  const covered = status !== "playing";
  const coverLabel = status === "ended" ? "Watch again" : status === "paused" ? "Resume" : "Play film";

  return (
    <div
      ref={frameRef}
      className={`relative w-full overflow-hidden bg-ink-900 ${
        fullscreen ? "h-full" : "aspect-video rounded-[14px] border-2 border-ink-900 shadow-[6px_6px_0_var(--ink-900)]"
      }`}
    >
      {/* The YouTube player, which can't be clicked: no way through to YouTube. */}
      <div className="pointer-events-none absolute inset-0" aria-hidden={covered}>
        <div ref={mountRef} className="h-full w-full" />
      </div>

      {status === "playing" && (
        <>
          {/* Tapping the picture pauses, as people expect. */}
          <button
            type="button"
            onClick={pause}
            aria-label="Pause video"
            className="absolute inset-0 h-full w-full cursor-pointer"
          />
          <div className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-ink-900/85 to-transparent px-3 pb-2 pt-8 text-white sm:gap-3 sm:px-4 sm:pb-3">
            <button type="button" onClick={pause} aria-label="Pause" className="rounded-full p-1.5 hover:bg-white/15">
              <Pause size={18} fill="currentColor" aria-hidden="true" />
            </button>
            <span className="shrink-0 text-xs font-semibold tabular-nums">
              {clock(time)} / {clock(duration)}
            </span>
            <input
              type="range"
              min={0}
              max={Math.max(duration, 1)}
              step={1}
              value={Math.min(time, duration || time)}
              onChange={(e) => seek(Number(e.target.value))}
              aria-label="Video progress"
              className="h-1.5 min-w-0 flex-1 cursor-pointer accent-orange-500"
            />
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Turn sound on" : "Mute"}
              className="rounded-full p-1.5 hover:bg-white/15"
            >
              {muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
            </button>
            {canFullscreen && (
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={fullscreen ? "Exit full screen" : "Full screen"}
                className="rounded-full p-1.5 hover:bg-white/15"
              >
                {fullscreen ? <Minimize size={18} aria-hidden="true" /> : <Maximize size={18} aria-hidden="true" />}
              </button>
            )}
          </div>
        </>
      )}

      {covered && (
        <button
          type="button"
          onClick={status === "ended" ? restart : start}
          disabled={status === "loading"}
          aria-label={`${coverLabel}: ${title}`}
          className="group absolute inset-0 h-full w-full"
        >
          <Image
            src={`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`}
            alt=""
            fill
            sizes="(min-width: 768px) 640px, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />
          <span className="absolute inset-0 bg-ink-900/15 transition-colors group-hover:bg-ink-900/5" />
          {/* In the corner rather than the centre: video thumbnails often
              carry their own title text across the middle. */}
          <span className="sticker absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-orange-500 px-4 py-2 font-bold text-ink-900 transition-transform group-hover:-translate-y-0.5 sm:bottom-4 sm:left-4 sm:px-5 sm:py-2.5">
            {status === "ended" ? (
              <RotateCcw size={16} aria-hidden="true" />
            ) : (
              <Play size={16} fill="currentColor" aria-hidden="true" />
            )}
            {status === "loading" ? "Loading…" : coverLabel}
          </span>
        </button>
      )}
    </div>
  );
}
