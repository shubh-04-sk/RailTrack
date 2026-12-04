import type { SavedJourney } from "@/types/journey";
import { Link } from "react-router";
import { FaArrowRightLong } from "react-icons/fa6";

interface RecentJourneysProps {
  journeys: SavedJourney[];
}

const RecentJourneys = ({ journeys }: RecentJourneysProps) => {
  // Sort newest first and display only 3 journeys
  const recentJourneys = [...journeys]
    .sort(
      (a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime()
    )
    .slice(0, 3);

  const formatDeparture = (departure: string) => {
    const date = new Date(departure);

    if (Number.isNaN(date.getTime())) return departure;

    return new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      day: "numeric",
      month: "short",
    }).format(date);
  };

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card lg:col-span-2">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-base font-extrabold text-slate-900">
            Recent Journeys
          </h3>
          <p className="text-xs text-slate-500">
            Your latest saved train trips
          </p>
        </div>

        <Link
          to="/my-journey"
          className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-primary-50 hover:text-[#942B43] transition"
        >
          <span className="flex items-center gap-2">
            View All <FaArrowRightLong size={15} />
          </span>
        </Link>
      </div>

      {/* Journey List */}
      <div className="mt-3 divide-y divide-slate-100">
        {recentJourneys.length > 0 ? (
          recentJourneys.map((journey) => {
            const isCompleted = journey.status === "completed";

            return (
              <div
                key={journey.id}
                className="flex flex-col gap-3 rounded-xl p-2.5 py-4 transition hover:bg-slate-50/60 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  {/* Route */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-extrabold text-slate-900">
                      {journey.fromStation}
                    </span>

                    <span className="font-bold text-[#902D41]">→</span>

                    <span className="text-sm font-extrabold text-slate-900">
                      {journey.toStation}
                    </span>

                    {journey.products?.[0] && (
                      <span className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-700">
                        {journey.products[0]}
                      </span>
                    )}
                  </div>

                  {/* Journey Details */}
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {formatDeparture(journey.departure)}
                    {" • "}
                    {journey.duration}
                    {" • "}
                    {journey.transfers === 0
                      ? "Direct"
                      : `${journey.transfers} transfer${
                          journey.transfers > 1 ? "s" : ""
                        }`}
                    {journey.departurePlatform &&
                      ` • Pl. ${journey.departurePlatform}`}
                  </p>
                </div>

                {/* Status */}
                <span
                  className={`self-start rounded-full border px-3 py-1 text-xs font-bold sm:self-auto ${
                    isCompleted
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-blue-200 bg-blue-50 text-blue-700"
                  }`}
                >
                  {isCompleted ? "✓ Completed" : "⏳ Planned"}
                </span>
              </div>
            );
          })
        ) : (
          // Empty State
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <p className="text-sm font-bold text-slate-700">
              No journeys saved yet
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Start planning your next train journey.
            </p>

            <Link
              to="/plan-journey"
              className="mt-4 rounded-lg bg-[#902D41] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#762536]"
            >
              Plan a Journey
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecentJourneys;
