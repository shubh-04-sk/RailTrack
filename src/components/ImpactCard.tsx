import { Link } from "react-router";
import type { SavedJourney } from "@/types/journey";
import { FaArrowRightLong } from "react-icons/fa6";

interface ImpactCardProps {
  journeys: SavedJourney[];
}

const ImpactCard = ({ journeys }: ImpactCardProps) => {
  const totalJourneys = journeys.length;

  const directJourneys = journeys.filter(
    (journey) => journey.transfers === 0
  ).length;

  const transferJourneys = journeys.filter(
    (journey) => journey.transfers > 0
  ).length;

  const directPercentage = totalJourneys
    ? Math.round((directJourneys / totalJourneys) * 100)
    : 0;

  const transferPercentage = totalJourneys
    ? Math.round((transferJourneys / totalJourneys) * 100)
    : 0;

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card flex flex-col justify-between">
      <div>
        <h3 className="text-base font-extrabold text-slate-900">
          Connection Types & Eco Impact
        </h3>

        <p className="mt-0.5 text-xs text-slate-500">
          Train transfer efficiency & estimated environmental benefit
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                Direct Trains ({directJourneys})
              </span>

              <span>{directPercentage}%</span>
            </div>

            <div className="mt-2 h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-emerald-500 transition-all"
                style={{ width: `${directPercentage}%` }}
              ></div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500"></span>
                Transfers Required ({transferJourneys})
              </span>

              <span>{transferPercentage}%</span>
            </div>

            <div className="mt-2 h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full bg-amber-500 transition-all"
                style={{ width: `${transferPercentage}%` }}
              ></div>
            </div>
          </div>

          <div className="rounded-xl bg-emerald-50 border border-emerald-200/80 p-3.5 flex items-center justify-between text-xs">
            <div>
              <p className="font-bold text-emerald-900">
                🌱 Estimated CO2 Avoided
              </p>

              <p className="text-emerald-700 text-[11px] mt-0.5">
                Compared to highway automobile travel
              </p>
            </div>

            <span className="text-base font-extrabold text-emerald-800">
              ~ {totalJourneys} trips
            </span>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-100 mt-4 flex justify-end">
        <Link
          to="/plan-journey"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#942B43] hover:text-primary-dark transition"
        >
          <span className="flex gap-2 ">
            Search New Route <FaArrowRightLong size={15} />
          </span>
        </Link>
      </div>
    </div>
  );
};

export default ImpactCard;
