import { Link } from "react-router";
import { IoSearch } from "react-icons/io5";
import { GoDotFill } from "react-icons/go";
import useLocalStorage from "@/hooks/useLocalStorage";
import type { SavedJourney } from "@/types/journey";
import { calculateTravelAnalytics } from "@/utils/travelAnalytics";

const HeroCard = () => {
  const [savedJourneys] = useLocalStorage<SavedJourney[]>(
    "railtrack_saved_journeys",
    []
  );

  const analytics = calculateTravelAnalytics(savedJourneys);

  return (
    <div className="relative overflow-hidden rounded-3xl   p-7 sm:p-9 text-white shadow-xl bg-[#902D41]">
      <div className="pointer-events-none absolute -right-12 -bottom-16 h-64 w-64 rounded-full bg-[#902D41] blur-2xl"></div>
      <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#902D41] px-3 py-1 text-xs font-bold uppercase tracking-wider backdrop-blur-md border border-white/20">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Railtrack Lite <GoDotFill /> Client-Side Edition
          </span>
          <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight">
            Plan, Track & Log Your Train Journeys
          </h2>
          <p className="mt-2 text-sm sm:text-base text-red-100 font-normal leading-relaxed">
            Connect to live Swiss public transport timetables with zero backend
            complexity. Master React hooks, Axios, and LocalStorage with modern
            Tailwind design.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/plan-journey"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#902D41] shadow-lg transition-all duration-200 hover:bg-slate-100 hover:scale-105 active:scale-95"
          >
            <span className="mr-3 h-5 w-5 text-xl">
              <IoSearch />
            </span>

            <span>Search Connections</span>
          </Link>
          <Link
            to="/my-journey"
            className="inline-flex items-center gap-2 rounded-xl bg-white/15 border border-white/30 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition-all duration-200 hover:bg-white/25 active:scale-95"
          >
            <span>My Trips {analytics.totalJourneys}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroCard;
