import { Pencil, Trash2 } from "lucide-react";
import type { SavedJourney } from "@/types/journey";
import { IoMdCheckmark, IoMdStopwatch } from "react-icons/io";
import { FaHourglassHalf } from "react-icons/fa";
import { GrNotes } from "react-icons/gr";
import { LuMoveRight } from "react-icons/lu";

interface JourneyCardProps {
  journey: SavedJourney;
  onEditNotes: (id: string, notes: string) => void;
  onToggleStatus: (id: string) => void;
  onDelete: (id: string) => void;
}

const formatTime = (dateString: string) => {
  return new Date(dateString).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString([], {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const JourneyCard = ({
  journey,
  onEditNotes,
  onToggleStatus,
  onDelete,
}: JourneyCardProps) => {
  const isCompleted = journey.status === "completed";

  return (
    <article className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card transition-all hover:shadow-card-hover">
      <div
        className={`absolute left-0 right-0 top-0 h-1.5 ${
          isCompleted ? "bg-emerald-500" : "bg-blue-500"
        }`}
      />

      <div>
        <div className="flex items-start justify-between gap-3 pt-1">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Route
            </span>

            <h3 className="text-lg font-extrabold text-slate-900 flex gap-2">
              {journey.fromStation}
              <span className="px-2 font-light text-[#902D41] ">
                <LuMoveRight size={25} />
              </span>
              {journey.toStation}
            </h3>
          </div>

          <span
            className={`rounded-full border px-3 py-1 text-xs font-bold flex gap-1  ${
              isCompleted
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-blue-200 bg-blue-50 text-blue-700"
            }`}
          >
            {isCompleted ? (
              <>
                <IoMdCheckmark size={15} /> Completed
              </>
            ) : (
              <>
                <FaHourglassHalf size={13} />
                Mark as Planned
              </>
            )}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Departure
            </p>

            <p className="mt-1 text-base font-extrabold text-slate-900">
              {formatTime(journey.departure)}
            </p>

            <p className="text-[11px] font-medium text-slate-500">
              {formatDate(journey.departure)}
              {journey.departurePlatform && (
                <span className="font-bold text-slate-700">
                  • Pl. {journey.departurePlatform}
                </span>
              )}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Arrival
            </p>

            <p className="mt-1 text-base font-extrabold text-slate-900">
              {formatTime(journey.arrival)}
            </p>

            <p className="text-[11px] font-medium text-slate-500">
              {formatDate(journey.arrival)}
              {journey.arrivalPlatform && (
                <span className="font-bold text-slate-700">
                  • Pl. {journey.arrivalPlatform}
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="mt-3.5 flex flex-wrap gap-2 text-xs">
          <span className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 font-bold text-slate-700 flex gap-1">
            <IoMdStopwatch size={13} /> {journey.durationMinutes} min
          </span>

          <span className="rounded-lg border border-slate-200 bg-slate-100 px-2.5 py-1 text-slate-600">
            {journey.transfers === 0
              ? "Direct Train"
              : `${journey.transfers} Transfer(s)`}
          </span>

          {journey.products.map((product, index) => (
            <span
              key={`${product}-${index}`}
              className="rounded-lg border border-[#902D41]/20 bg-[#FDF2F4] px-2.5 py-1 font-bold text-[#902D41]"
            >
              {product}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-start justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/80 p-3 text-xs">
          <span className="font-medium text-slate-700 flex gap-2">
            <GrNotes className="text-[#762437]" />
            {journey.notes || "No notes added yet."}
          </span>

          <button
            onClick={() => onEditNotes(journey.id, journey.notes)}
            className="flex shrink-0 cursor-pointer items-center gap-1 font-semibold text-[#902D41] hover:underline"
          >
            <Pencil size={13} />
            Edit
          </button>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs">
        <button
          onClick={() => onToggleStatus(journey.id)}
          className="cursor-pointer font-bold text-[#902D41] transition hover:text-[#762437] flex gap-1"
        >
          {isCompleted ? (
            <>
              Mark as Planned <FaHourglassHalf size={13} />
            </>
          ) : (
            <>
              Mark as Completed <IoMdCheckmark size={15} />
            </>
          )}
        </button>

        <button
          onClick={() => onDelete(journey.id)}
          className="inline-flex cursor-pointer items-center gap-1 font-semibold text-slate-400 transition hover:text-red-600"
        >
          <Trash2 size={15} />
          Remove
        </button>
      </div>
    </article>
  );
};

export default JourneyCard;
