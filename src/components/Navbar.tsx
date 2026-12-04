import useLocalStorage from "@/hooks/useLocalStorage";
import type { SavedJourney } from "@/types/journey";
import { calculateTravelAnalytics } from "@/utils/travelAnalytics";
import { Plus } from "lucide-react";
import { Link, useLocation } from "react-router";

const Navbar = () => {
  const [savedJourneys] = useLocalStorage<SavedJourney[]>(
    "railtrack_saved_journeys",
    []
  );
  const location = useLocation();

  const pageTitles: Record<string, string> = {
    "/": "Dashboard",
    "/my-journey": "My Journey",
    "/plan-journey": "Plan Journey",
    "/travel-state": "Travel Status",
  };

  const currentPage = pageTitles[location.pathname] || "Dashboard";

  const analytics = calculateTravelAnalytics(savedJourneys);

  return (
    <nav className="flex min-h-20 w-full shrink-0 items-center justify-between gap-4 border-b border-gray-300 bg-white px-4 sm:px-6 lg:px-10">
      <div className="flex min-w-0 flex-col justify-center gap-1">
        <div className="flex items-center gap-2 text-sm font-medium">
          <span className="text-slate-500">Railtrack</span>
          <span className="text-slate-300">/</span>
          <span className="text-slate-700">{currentPage} </span>
        </div>

        <h1 className="text-2xl leading-7 font-bold text-slate-900">
          {currentPage}
        </h1>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-2 sm:px-3.5 py-1.5">
          <span className="text-emerald-500">◉</span>

          <span className="hidden text-sm font-semibold text-emerald-800 sm:inline">
            LocalStorage
          </span>

          <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-200 px-1.5 text-xs font-bold text-emerald-800">
            {analytics.totalJourneys}
          </span>
        </div>

        <Link to="/plan-journey">
          <button className="flex items-center gap-2 rounded-xl bg-[#942B43] px-3 sm:px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7f2339] cursor-pointer">
            <Plus size={19} strokeWidth={2} />
            <span className="hidden sm:inline ">Plan Journey</span>
          </button>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
