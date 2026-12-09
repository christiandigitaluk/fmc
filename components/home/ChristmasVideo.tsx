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
          <p className="mb-4 max-w-md text-[var(--text-body)]" style={{ fontSize: "var(--text-lead)" }}>
            A short film from the Methodist Church in Britain for the Christmas season.
          </p>
          <p className="max-w-md font-semibold text-[var(--text-heading)]">
            It&apos;s great to see young Dean from our Winchester Road church featured.
          </p>
        </div>
        <YouTubeEmbed id={VIDEO_ID} title={TITLE} />
      </div>
    </section>
  );
}
