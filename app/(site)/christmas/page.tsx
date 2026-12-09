import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { EventPoster } from "@/components/events/EventPoster";
import { IcsExportButton } from "@/components/events/IcsExportButton";
import { PageAccents } from "@/components/ui/PageAccents";
import { getChurches, getEvents } from "@/lib/content";
import { eventLocation } from "@/lib/eventLocation";
import type { CircuitEvent } from "@/lib/types";

export const metadata: Metadata = {
  title: "Christmas services",
  description:
    "Carols, nativities, Christingles and Christmas Day services at Forest Methodist Circuit churches across Waltham Forest, Wanstead and Loughton.",
  alternates: { canonical: "/christmas" },
};

// Services drop off as they pass (getEvents filters out anything that has
// ended), so the page has to be rebuilt as the days go by.
export const revalidate = 3600;

function dayHeading(iso: string): string {
  const day = iso.slice(0, 10);
  if (day.endsWith("-12-24")) return "Christmas Eve";
  if (day.endsWith("-12-25")) return "Christmas Day";
  if (day.endsWith("-12-31")) return "New Year's Eve";
  return new Date(`${day}T12:00:00`).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
}

function timeLabel(iso: string): string {
  const [h, m] = iso.slice(11, 16).split(":").map(Number);
  const hour = h % 12 || 12;
  return `${hour}${m ? `.${String(m).padStart(2, "0")}` : ""}${h >= 12 ? "pm" : "am"}`;
}

/**
 * Christmas across the circuit: every event tagged "Advent & Christmas" in
 * Studio, grouped by day. Adding another church's services is a matter of
 * creating the events and ticking that box; nothing here needs to change.
 */
export default async function ChristmasPage() {
  const [events, churches] = await Promise.all([getEvents(), getChurches()]);
  const services = events
    .filter((e) => e.season === "christmas")
    .sort((a, b) => a.startDateTime.localeCompare(b.startDateTime));

  const days: { key: string; heading: string; items: CircuitEvent[] }[] = [];
  for (const service of services) {
    const key = service.startDateTime.slice(0, 10);
    const day = days.find((d) => d.key === key);
    if (day) day.items.push(service);
    else days.push({ key, heading: dayHeading(service.startDateTime), items: [service] });
  }

  return (
    <div className="relative container-max max-w-4xl py-14 md:py-20">
      <PageAccents variant="plus" />
      <p className="eyebrow mb-3">Advent &amp; Christmas 2026</p>
      <h1 style={{ fontSize: "var(--text-h1)" }} className="mb-4 max-w-2xl">
        Christmas across the circuit
      </h1>
      <p className="mb-12 max-w-2xl text-[var(--text-body)]" style={{ fontSize: "var(--text-lead)" }}>
        Carols, nativities, Christingles and Christmas Day worship at our churches. Everyone is welcome, whether
        you come every week or this is your first time. Add any service straight to your calendar.
      </p>

      {days.length === 0 ? (
        <p className="rounded-[10px] bg-white p-6 text-[var(--text-body)] shadow-[var(--shadow-card)]">
          Our Christmas services have finished for this year. Thank you to everyone who joined us, and see the{" "}
          <Link href="/events" className="text-forest-600 underline">
            events page
          </Link>{" "}
          for what&apos;s coming up next.
        </p>
      ) : (
        <div className="flex flex-col gap-10">
          {days.map((day) => (
            <section key={day.key} aria-labelledby={`day-${day.key}`}>
              <h2
                id={`day-${day.key}`}
                className="sticker mb-4 inline-flex -rotate-1 items-center rounded-full bg-orange-500 px-4 py-1.5 font-extrabold uppercase tracking-wide text-ink-900"
                style={{ fontSize: "var(--text-body-size)" }}
              >
                {day.heading}
              </h2>
              <ul className="flex flex-col gap-3">
                {day.items.map((service) => {
                  const church = churches.find((c) => c.slug === service.churchSlug);
                  const location = eventLocation(service, church);
                  return (
                    <li
                      key={service.slug}
                      id={service.slug}
                      className="scroll-mt-28 flex flex-col gap-4 rounded-[10px] border border-line-200 bg-white p-5 shadow-[var(--shadow-card)] sm:flex-row sm:items-start sm:gap-6 sm:p-6"
                    >
                      <p
                        className="shrink-0 font-bold text-forest-700 sm:w-20"
                        style={{ fontSize: "var(--text-h3)", lineHeight: 1.1 }}
                      >
                        {timeLabel(service.startDateTime)}
                      </p>
                      <div className="min-w-0 flex-1">
                        <h3 className="mb-1 font-bold text-[var(--text-heading)]" style={{ fontSize: "var(--text-h3)" }}>
                          {service.title}
                        </h3>
                        <p className="mb-2 text-sm text-[var(--text-body)]">{service.description}</p>
                        <p className="flex items-start gap-1.5 text-sm">
                          <MapPin size={16} className="mt-0.5 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                          {church && !service.location ? (
                            <Link href={`/churches/${church.slug}`} className="text-forest-600">
                              {location}
                            </Link>
                          ) : (
                            <span className="text-[var(--text-muted)]">{location}</span>
                          )}
                        </p>
                      </div>
                      <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                        <IcsExportButton event={service} location={location} />
                        {service.image && (
                          <EventPoster
                            src={service.image}
                            title={service.title}
                            width={service.imageWidth}
                            height={service.imageHeight}
                          />
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}

      <p className="mt-12 max-w-2xl text-[var(--text-body)]">
        More services from across the circuit will be added as our churches confirm them. Looking for a regular
        Sunday service? See the{" "}
        <Link href="/preaching-plan" className="text-forest-600 underline">
          preaching plan
        </Link>
        .
      </p>
    </div>
  );
}
