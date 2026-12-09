import { ExternalLink } from "lucide-react";
import { YouTubeEmbed } from "@/components/ui/YouTubeEmbed";

/**
 * The Methodist Church's Christmas film, under the homepage's Christmas
 * section. The homepage only renders it while Christmas services are still
 * to come, so it goes when the rest of the Christmas content does.
 */
const VIDEO_ID = "81BlC8tU1Nw";
const TITLE = "Living a Methodist way of life at Christmas";

export function ChristmasVideo() {
  return (
    <section aria-labelledby="christmas-video-heading" className="container-max pb-4 pt-10 md:pt-14">
      <div className="grid items-center gap-8 md:grid-cols-[1fr_1.5fr] md:gap-12">
        <div>
          <p className="eyebrow mb-3">From the Methodist Church</p>
          <h2
            id="christmas-video-heading"
            className="mb-4 font-bold text-ink-900"
            style={{ fontSize: "var(--text-h2)", lineHeight: 1.1 }}
          >
            {TITLE}
          </h2>
          <p className="mb-5 max-w-md text-[var(--text-body)]" style={{ fontSize: "var(--text-lead)" }}>
            A short film from the Methodist Church in Britain for the Christmas season. Press play to watch here.
          </p>
          <a
            href={`https://www.youtube.com/watch?v=${VIDEO_ID}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-600 hover:text-forest-700"
          >
            Watch on YouTube
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
        <YouTubeEmbed id={VIDEO_ID} title={TITLE} />
      </div>
    </section>
  );
}
