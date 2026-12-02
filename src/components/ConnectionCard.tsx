import { GoDot, GoDotFill } from "react-icons/go";
import type { Connection } from "../types/journey";

interface ConnectionCardProps {
  connection: Connection;
  onSave: (connection: Connection) => void;
  isSaved: boolean;
}

const formatTime = (value?: string) => {
  if (!value) return "N/A";

  return new Date(value).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatDuration = (duration: string) => {
  const match = duration.match(/(\d+)d(\d+):(\d+):(\d+)/);

  if (!match) return duration;

  const totalHours = Number(match[1]) * 24 + Number(match[2]);
  const minutes = Number(match[3]);

  return totalHours > 0 ? `${totalHours}h ${minutes}m` : `${minutes} min`;
};

const ConnectionCard = ({
  connection,
  onSave,
  isSaved,
}: ConnectionCardProps) => {
  const departure = connection.from.departure;
  const arrival = connection.to.arrival;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs text-slate-500">Departure</p>
          <h3 className="text-2xl font-bold text-slate-900">
            {formatTime(departure)}
          </h3>
          <p className="text-sm font-medium text-slate-700">
            {connection.from.station.name}
          </p>
          <p className="mt-1 text-xs text-slate-500 rounded-full p-1 bg-[#e8e8e8]">
            Platform: {connection.from.platform || "N/A"}
          </p>
        </div>

        <div className="min-w-28 flex-1 text-center">
          <p className="text-sm font-semibold text-slate-700">
            {formatDuration(connection.duration)}
          </p>
          {/* <div className="my-2 h-px bg-slate-200" /> */}
          <div className="relative w-full flex items-center">
            <GoDot className="text-[#902D41]" />
            <div className="h-0.5 w-full bg-slate-200"></div>

            <GoDotFill className="text-[#902D41]" />
          </div>
          <p className="text-xs text-green-600">
            {connection.transfers === 0
              ? "Direct"
              : `${connection.transfers} transfer(s)`}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">Arrival</p>
          <h3 className="text-2xl font-bold text-slate-900">
            {formatTime(arrival)}
          </h3>
          <p className="text-sm font-medium text-slate-700">
            {connection.to.station.name}
          </p>
          <p className="mt-1 text-xs text-slate-500 rounded-full p-1 bg-[#e8e8e8]">
            Platform: {connection.to.platform || "N/A"}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <div className="flex flex-wrap gap-2">
          {connection.products?.map((product, index) => (
            <span
              key={`${product}-${index}`}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
            >
              {product}
            </span>
          ))}
        </div>

        <button
          type="button"
          disabled={isSaved}
          onClick={() => onSave(connection)}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
            isSaved
              ? "cursor-not-allowed bg-emerald-50 text-emerald-700"
              : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          {isSaved ? "Saved ✓" : "Save Journey"}
        </button>
      </div>
    </div>
  );
};

export default ConnectionCard;
