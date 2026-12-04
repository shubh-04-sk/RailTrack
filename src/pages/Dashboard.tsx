import Card from "@/components/Card";
import HeroCard from "@/components/HeroCard";
import LearningCard from "@/components/LearningCard";
import RecentJourneys from "@/components/RecentJourneys";
import ScenicCard from "@/components/ScenicCard";
import useLocalStorage from "@/hooks/useLocalStorage";
import type { SavedJourney } from "@/types/journey";
import { calculateTravelAnalytics } from "@/utils/travelAnalytics";
import { TrainFront } from "lucide-react";
import { FaRegCircleCheck } from "react-icons/fa6";
import { LuCalendar } from "react-icons/lu";
import { MdOutlineWatchLater } from "react-icons/md";
import { Link } from "react-router";

const Dashboard = () => {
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
    <main>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 space-y-6">
        <HeroCard />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <RecentJourneys journeys={savedJourneys} />

          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <span>Scenic Routes</span>
                <span className="text-amber-500">✨</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Popular Swiss rail lines to explore
              </p>

              <div className="mt-4 space-y-2.5">
                <Link
                  to="/plan-journey"
                  className="group flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-xs transition hover:border-amber-700 hover:bg-[#FDF2F4]"
                >
                  <ScenicCard
                    station="Zürich HB → Bern"
                    train="Fast InterCity line"
                  />
                </Link>
                <Link
                  to="/plan-journey"
                  className="group flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-xs transition hover:border-amber-700 hover:bg-[#FDF2F4]"
                >
                  <ScenicCard
                    station=" Genève → Lausanne"
                    train="Lake Geneva shoreline"
                  />
                </Link>
                <Link
                  to="/plan-journey"
                  className="group flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-xs transition hover:border-amber-700 hover:bg-[#FDF2F4] "
                >
                  <ScenicCard
                    station=" Basel SBB → Luzern"
                    train="Central Swiss connection"
                  />
                </Link>
              </div>
            </div>

            <LearningCard />
          </div>
        </div>
      </div>
    </main>
  );
};

export default Dashboard;
