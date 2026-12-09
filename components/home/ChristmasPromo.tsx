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

export function ChristmasPromo({ services, churches }: { services: CircuitEvent[]; churches: Church[] }) {
  if (services.length === 0) return null;
  const next = services.slice(0, 3);

  return (
    <section aria-labelledby="christmas-promo-heading" className="container-max pb-4 pt-10 md:pt-14">
      <div className="sticker relative overflow-hidden rounded-[20px] bg-forest-700 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border-2 border-orange-500/50"
        />
        <div className="relative grid gap-8 p-6 sm:p-8 md:grid-cols-[1fr_1.2fr] md:items-center lg:p-12">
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

          <ul className="flex flex-col gap-3">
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
