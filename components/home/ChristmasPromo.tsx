import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Church, CircuitEvent } from "@/lib/types";

/**
 * Homepage pointer to /christmas, under the hero: the next few Christmas
 * services and a link to the full list. Renders nothing once the last
 * service has passed, so it needs no taking down after Christmas.
 */
function whenLabel(iso: string): string {
  const day = iso.slice(0, 10);
  const [h, m] = iso.slice(11, 16).split(":").map(Number);
  const time = `${h % 12 || 12}${m ? `.${String(m).padStart(2, "0")}` : ""}${h >= 12 ? "pm" : "am"}`;
  const date = day.endsWith("-12-24")
    ? "Christmas Eve"
    : day.endsWith("-12-25")
      ? "Christmas Day"
      : day.endsWith("-12-31")
        ? "New Year's Eve"
        : new Date(`${day}T12:00:00`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  return `${date}, ${time}`;
}

/** A four-pointed star; the long lower point is the light shining down. */
function Star({ className, tail = 1 }: { className?: string; tail?: number }) {
  const bottom = 50 + 50 * tail;
  return (
    <svg viewBox={`0 0 100 ${bottom}`} className={className} aria-hidden="true">
      <path d={`M50 0 L57 43 L100 50 L57 57 L50 ${bottom} L43 57 L0 50 L43 43 Z`} fill="currentColor" />
    </svg>
  );
}

/**
 * The nativity, kept quiet: the star in the top corner, small twinkling
 * stars, and low hills with a stable whose doorway glows, standing under
 * the star. Flat shapes in the palette's own greens, cream and orange, so it
 * reads as part of the card rather than clip art pasted onto it. Purely
 * decorative and hidden from screen readers.
 */
function NativityScene() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {/* Star of Bethlehem, with a soft orange glow behind it */}
      <div className="absolute right-6 top-4 sm:right-10 sm:top-5 lg:right-[4.25rem]">
        <div className="absolute left-1/2 top-[34%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/30 blur-2xl sm:h-28 sm:w-28" />
        <Star tail={1.6} className="relative h-20 w-[3.1rem] text-cream-50 sm:h-24 sm:w-[3.75rem]" />
        <Star className="absolute left-1/2 top-[19%] h-5 w-5 -translate-x-1/2 rotate-45 text-orange-500/80 sm:h-6 sm:w-6" />
      </div>

      {/* Twinkles */}
      <Star className="absolute right-[34%] top-8 hidden h-4 w-4 text-cream-50/70 md:block" />
      <Star className="absolute right-[24%] top-14 h-3 w-3 text-cream-50/60" />
      <Star className="absolute right-[44%] top-20 hidden h-3 w-3 text-cream-50/50 md:block" />

      {/* Hills along the bottom */}
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-16 w-full sm:h-20"
      >
        <path d="M0 70 C 180 30, 360 90, 600 60 S 1000 20, 1200 55 L1200 120 L0 120 Z" fill="rgba(0,0,0,0.08)" />
        <path d="M0 95 C 240 60, 420 110, 700 85 S 1050 60, 1200 80 L1200 120 L0 120 Z" fill="#156638" />
      </svg>

      {/* The stable, under the star, with light in the doorway */}
      <svg viewBox="0 0 120 92" className="absolute bottom-3 right-6 h-14 w-[4.5rem] sm:bottom-4 sm:right-10 sm:h-[4.5rem] sm:w-24 lg:right-14">
        <defs>
          <radialGradient id="stable-glow" cx="50%" cy="80%" r="60%">
            <stop offset="0%" stopColor="#f2803d" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#f2803d" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="60" cy="74" rx="58" ry="22" fill="url(#stable-glow)" />
        <path d="M6 42 L60 8 L114 42 L104 42 L104 92 L16 92 L16 42 Z" fill="#11502c" />
        <path d="M2 44 L60 6 L118 44" fill="none" stroke="#fbf8f1" strokeOpacity="0.55" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M48 92 V68 a12 12 0 0 1 24 0 V92 Z" fill="#f2803d" />
        <path d="M54 92 V72 a6 6 0 0 1 12 0 V92 Z" fill="#fde3cf" fillOpacity="0.85" />
      </svg>
    </div>
  );
}

export function ChristmasPromo({ services, churches }: { services: CircuitEvent[]; churches: Church[] }) {
  if (services.length === 0) return null;
  const next = services.slice(0, 3);

  return (
    <section aria-labelledby="christmas-promo-heading" className="container-max pb-4 pt-10 md:pt-14">
      <div className="sticker relative overflow-hidden rounded-[20px] bg-forest-700 text-white">
        <NativityScene />
        {/* Extra bottom padding leaves the hills and stable a clear band. */}
        <div className="relative grid gap-8 p-6 pb-24 pt-10 sm:p-8 sm:pb-28 sm:pt-12 md:grid-cols-[1fr_1.2fr] md:items-center lg:p-12 lg:pb-28">
          <div>
            <span className="sticker mb-5 inline-flex -rotate-2 items-center rounded-full bg-orange-500 px-4 py-1.5 text-sm font-extrabold uppercase tracking-wide text-ink-900">
              Advent &amp; Christmas
            </span>
            <h2
              id="christmas-promo-heading"
              className="mb-3 font-bold text-white"
              style={{ fontSize: "var(--text-h1)", lineHeight: 1.05 }}
            >
              Christmas across the circuit
            </h2>
            <p className="mb-6 max-w-md text-forest-100" style={{ fontSize: "var(--text-lead)" }}>
              Carols, nativities, Christingles and Christmas Day worship. Everyone is welcome.
            </p>
            <Link
              href="/christmas"
              className="sticker inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-bold text-forest-700 hover:bg-forest-100"
            >
              See all Christmas services
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {/* Pushed down on wide screens so the star above it stays in view. */}
          <ul className="flex flex-col gap-3 md:pt-24">
            {next.map((service) => {
              const church = churches.find((c) => c.slug === service.churchSlug);
              return (
                <li key={service.slug}>
                  <Link
                    href={`/christmas#${service.slug}`}
                    className="flex flex-col gap-0.5 rounded-[10px] border-2 border-ink-900 bg-white px-4 py-3 text-ink-900 transition-transform hover:-translate-y-0.5"
                  >
                    <span className="text-sm font-bold uppercase tracking-wide text-forest-700">
                      {whenLabel(service.startDateTime)}
                    </span>
                    <span className="font-bold">{service.title}</span>
                    <span className="text-sm text-[var(--text-body)]">
                      {service.location
                        ? service.location.split(",")[0]
                        : church?.name ?? ""}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
