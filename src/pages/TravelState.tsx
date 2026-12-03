import Card from "@/components/Card";
import { Plus, TrainFront } from "lucide-react";
import { Link } from "react-router";

import { MdOutlineWatchLater } from "react-icons/md";
import { FaRegCircleCheck } from "react-icons/fa6";
import FavoriteStation from "@/components/FavoriteStation";
import ImpactCard from "@/components/ImpactCard";

import useLocalStorage from "@/hooks/useLocalStorage";
import type { SavedJourney } from "@/types/journey";
import { calculateTravelAnalytics } from "@/utils/travelAnalytics";
import { LuCalendar } from "react-icons/lu";

const TravelState = () => {
  const [savedJourneys] = useLocalStorage<SavedJourney[]>(
    "railtrack_saved_journeys",
    []
  );

  const analytics = calculateTravelAnalytics(savedJourneys);

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return `${hours}h ${remainingMinutes}m`;
  };

  return (
    <main className="flex-1 sh py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 space-y-6">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 ">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Travel Analytics & Metrics
                </h2>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                  Calculated Client-Side
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                Computed in real time using TypeScript array reducers (
                <code className="bg-slate-100 px-1 py-0.5 rounded text-[11px]">
                  .reduce()
                </code>
                ,
                <code className="bg-slate-100 px-1 py-0.5 rounded text-[11px]">
                  .filter()
                </code>
                ) on localStorage.
              </p>
            </div>

            <Link
              to="/plan-journey"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#942B43] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-primary-dark transition active:scale-95 self-start sm:self-auto"
            >
              <Plus size={19} strokeWidth={2} />

              <span>Plan Next Journey</span>
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <Card
            title="Total Journeys"
            number={String(analytics.totalJourneys)}
            icon={<TrainFront size={20} className=" text-[#902D41]" />}
            text="Logged Trips"
          />

          <Card
            title="Time on Rails"
            number={formatDuration(analytics.totalDuration)}
            icon={<MdOutlineWatchLater size={20} className="text-yellow-500" />}
            text={`${analytics.totalDuration} minutes`}
          />

          <Card
            title="Completed"
            number={String(analytics.completedJourneys)}
            icon={<FaRegCircleCheck size={20} className="text-green-500" />}
            text={`${
              analytics.totalJourneys
                ? Math.round(
                    (analytics.completedJourneys / analytics.totalJourneys) *
                      100
                  )
                : 0
            }% of journeys`}
          />

          <Card
            title="Planned Ahead"
            number={String(analytics.plannedJourneys)}
            icon={<LuCalendar size={20} className="text-blue-500 " />}
            text="Upcoming journeys"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <FavoriteStation journeys={savedJourneys} />

          <div>
            <ImpactCard journeys={savedJourneys} />
          </div>
        </div>
      </div>
    </main>
  );
};

export default TravelState;
