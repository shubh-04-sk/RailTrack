import { LuCirclePlus } from "react-icons/lu";
import { GrAppsRounded } from "react-icons/gr";
import { LuChartNoAxesColumnIncreasing } from "react-icons/lu";
import { AiOutlineHome } from "react-icons/ai";
import { FaRegTrashAlt } from "react-icons/fa";

import { NavLink } from "react-router";
import useLocalStorage from "@/hooks/useLocalStorage";
import type { SavedJourney } from "@/types/journey";

const SideBar = () => {
  const STORAGE_KEY = "railtrack_saved_journeys";

  const [savedJourneys, setSavedJourneys] = useLocalStorage<SavedJourney[]>(
    STORAGE_KEY,
    []
  );

  return (
    <aside className="hidden md:fixed md:inset-y-0 md:flex md:w-64 md:flex-col border-r border-slate-200/80 bg-white z-30">
      <div className="flex flex-1 flex-col overflow-y-auto pb-4 pt-5">
        <div className="flex items-center gap-2.5 px-5">
          <span className="text-2xl">🛤️</span>
          <div>
            <span className="text-lg font-extrabold text-slate-900 tracking-tight">
              railtrack
            </span>
            <span className="ml-1 rounded-md bg-primary-50 px-1.5 py-0.5 text-[15px] font-bold  bg-[#FDF2F4] text-[#942B43]">
              Lite
            </span>
          </div>
        </div>

        <nav className="mt-6 flex-1 space-y-1.5 px-3">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-all ${
                isActive
                  ? "bg-[#FDF2F4] text-[#902D41] font-bold shadow-xs"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium"
              }`
            }
          >
            <div className="flex items-center">
              <span className="mr-3 h-5 w-5 text-xl">
                <AiOutlineHome />
              </span>

              <span>Dashboard</span>
            </div>
          </NavLink>
          <NavLink
            to="/plan-journey"
            className={({ isActive }) =>
              `group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-all ${
                isActive
                  ? "bg-[#FDF2F4] text-[#902D41] font-bold shadow-xs"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium"
              }`
            }
          >
            <div className="flex items-center">
              <span className="mr-3 h-5 w-5 text-xl">
                <LuCirclePlus />
              </span>

              <span>Plan Journey</span>
            </div>
          </NavLink>

          <NavLink
            to="/my-journey"
            className={({ isActive }) =>
              `group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-all ${
                isActive
                  ? "bg-[#FDF2F4] text-[#902D41] font-bold shadow-xs"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium"
              }`
            }
          >
            <div className="flex items-center">
              <span className="mr-3 h-5 w-5 text-xl">
                <GrAppsRounded />
              </span>

              <span>My Journeys</span>
            </div>
            <span className="ml-auto rounded-full bg-primary-50  border border-primary-200 px-2 py-0.5 text-xs font-extrabold bg-[#f6d2d9] text-[#942B43]">
              {savedJourneys.length}
            </span>
          </NavLink>

          <NavLink
            to="/travel-state"
            className={({ isActive }) =>
              `group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-all ${
                isActive
                  ? "bg-[#FDF2F4] text-[#902D41] font-bold shadow-xs"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium"
              }`
            }
          >
            <div className="flex items-center">
              <span className="mr-3 h-5 w-5 text-xl">
                <LuChartNoAxesColumnIncreasing />
              </span>

              <span>Travel Stats</span>
            </div>
          </NavLink>
        </nav>
      </div>

      <div className="flex w-full border-t border-slate-200/80 p-4 bg-slate-50/50">
        <button
          onClick={() => {
            const confirmReset = window.confirm(
              "Are you sure you want to delete all saved journeys?"
            );

            if (confirmReset) {
              setSavedJourneys([]);
            }
          }}
          className="group flex w-full items-center text-xs font-medium text-slate-400 hover:text-red-600 transition px-1 py-1"
        >
          <span className="mr-2 h-4 w-4 text-slate-400 group-hover:text-red-600 transition-colors text-[15px]">
            <FaRegTrashAlt />
          </span>

          <span>Reset Local Trips</span>
        </button>
      </div>
    </aside>
  );
};

export default SideBar;
