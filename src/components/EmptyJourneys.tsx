import { Link } from "react-router";
import { TrainFront } from "lucide-react";

interface EmptyJourneysProps {
  title?: string;
  description?: string;
}

const EmptyJourneys = ({
  title = "No journeys found",
  description = "You haven't saved any journeys yet. Plan your next trip to get started.",
}: EmptyJourneysProps) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#FDF2F4] text-[#902D41]">
        <TrainFront size={30} />
      </div>

      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>

      <p className="mt-2 max-w-sm text-sm text-slate-500">{description}</p>

      <Link
        to="/plan-journey"
        className="mt-6 rounded-xl bg-[#902D41] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#762436]"
      >
        Plan New Journey
      </Link>
    </div>
  );
};

export default EmptyJourneys;
