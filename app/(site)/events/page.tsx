import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EventsExplorer } from "@/components/events/EventsExplorer";
import { getEvents, getChurches } from "@/lib/content";

export const metadata: Metadata = {
  title: "Events",
  description:
    "What's on at Forest Methodist Circuit: special services, youth activities and community events at our churches across Waltham Forest, Wanstead and Loughton.",
  alternates: { canonical: "/events" },
};

// Recurring events (e.g. "3rd Sunday") are resolved to their next upcoming
// occurrence relative to the current date — revalidate regularly so that
// rollover happens automatically in production, not just at the next deploy.
export const revalidate = 3600;

export default async function EventsPage() {
  const [events, churches] = await Promise.all([getEvents(), getChurches()]);

  return (
    <div className="container-max py-14 md:py-20">
      <p className="eyebrow mb-3">What&apos;s on</p>
      <h1 style={{ fontSize: "var(--text-h1)" }} className="mb-4 max-w-2xl">
        Events &amp; community groups
      </h1>
      <p className="mb-10 max-w-2xl text-lg text-[var(--text-body)]" style={{ fontSize: "var(--text-lead)" }}>
        From Sunday worship to youth socials and community coffee mornings, there is always something happening
        across the circuit. Add any event straight to your calendar.
      </p>
      {events.some((e) => e.season === "christmas") && (
        <Link
          href="/christmas"
          className="sticker mb-8 flex items-center justify-between gap-4 rounded-[10px] bg-forest-700 px-5 py-4 font-bold text-white hover:bg-forest-600"
        >
          <span>Christmas across the circuit: every carol service, nativity and Christmas Day service in one place</span>
          <ArrowRight size={18} className="shrink-0" aria-hidden="true" />
        </Link>
      )}
      <EventsExplorer events={events} churches={churches} />
    </div>
  );
}
