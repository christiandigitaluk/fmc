"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";

/**
 * A YouTube video that costs nothing until someone presses play.
 *
 * Until then it is just the video's own thumbnail with a play button, so
 * the page doesn't load YouTube's player (well over a megabyte of script)
 * for every visitor who never watches. Pressing play swaps in the real
 * player, from youtube-nocookie.com (YouTube's privacy-enhanced mode), and
 * starts it straight away so it still feels like a single click.
 */
export function YouTubeEmbed({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-[14px] border-2 border-ink-900 bg-ink-900 shadow-[6px_6px_0_var(--ink-900)]">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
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
            <Play size={16} fill="currentColor" aria-hidden="true" />
            Play film
          </span>
        </button>
      )}
    </div>
  );
}
