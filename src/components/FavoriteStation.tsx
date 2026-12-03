import type { SavedJourney } from "@/types/journey";
import { TrainFront } from "lucide-react";
import { TbTargetArrow } from "react-icons/tb";

interface FavoriteStationProps {
  journeys: SavedJourney[];
}

const FavoriteStation = ({ journeys }: FavoriteStationProps) => {
  const getTopStation = (stations: string[]) => {
    const counts: Record<string, number> = {};

    stations.forEach((station) => {
      const name = station.trim();

      if (name) {
        counts[name] = (counts[name] || 0) + 1;
      }
    });

    const topStation = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];

    return topStation ? { name: topStation[0], count: topStation[1] } : null;
  };

  const topDeparture = getTopStation(
    journeys.map((journey) => journey.fromStation)
  );

  const topArrival = getTopStation(
    journeys.map((journey) => journey.toStation)
  );

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card">
      <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
        <span>Favorite Station Hubs</span>
        <span className="text-amber-500">✨</span>
      </h3>

      <p className="mt-0.5 text-xs text-slate-500">
        Your most frequently visited railway stations
      </p>

      <div className="mt-5 space-y-3.5">
        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/80 p-4">
          <div className="flex items-center gap-3.5">
            <span className="rounded-xl bg-pink-50 p-2.5 text-primary font-bold">
              <TrainFront />
            </span>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Top Departure Hub
              </p>

              <p className="text-sm font-extrabold text-slate-900 mt-0.5">
                {topDeparture?.name || "No data yet"}
              </p>
            </div>
          </div>

          <span className="rounded-lg bg-white border border-slate-200 px-3 py-1 text-xs font-bold text-slate-800 shadow-xs">
            {topDeparture ? `${topDeparture.count} departures` : "0 departures"}
          </span>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/80 p-4">
          <div className="flex items-center gap-3.5">
            <span className="rounded-xl bg-emerald-50 p-2.5 text-red-500 font-bold">
              <TbTargetArrow size={20} />
            </span>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Top Destination
              </p>

              <p className="text-sm font-extrabold text-slate-900 mt-0.5">
                {topArrival?.name || "No data yet"}
              </p>
            </div>
          </div>

          <span className="rounded-lg bg-white border border-slate-200 px-3 py-1 text-xs font-bold text-slate-800 shadow-xs">
            {topArrival ? `${topArrival.count} arrivals` : "0 arrivals"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default FavoriteStation;
