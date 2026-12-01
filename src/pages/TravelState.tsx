import Card from "@/components/Card";
import { Plus } from "lucide-react";
import { Link } from "react-router";

import { MdOutlineWatchLater } from "react-icons/md";
import { FaRegCircleCheck } from "react-icons/fa6";
import { IoCalendarNumber } from "react-icons/io5";
import ConnectionCard from "@/components/ConnectionCard";
import FavoriteStation from "@/components/FavoriteStation";

const TravelState = () => {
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
                Computed in real time using vanilla JavaScript array reducers (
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
            number="2"
            icon={<MdOutlineWatchLater />}
            text="Logged Trips"
          />
          <Card
            title="Time on Rails"
            number="1h 45m"
            icon={<MdOutlineWatchLater />}
            text="105 mins"
          />
          <Card
            title="Completed"
            number="1"
            icon={<FaRegCircleCheck />}
            text="50%"
          />

          <Card
            title="Planned Ahead"
            number="1"
            icon={<IoCalendarNumber />}
            text="Upcoming"
          />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <FavoriteStation />

          {/* <!-- Connection Types & Eco Impact --> */}
          <div>
            <ConnectionCard />
          </div>
        </div>
      </div>
    </main>
  );
};

export default TravelState;
