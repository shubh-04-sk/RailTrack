import Card from "@/components/Card";
import HeroCard from "@/components/HeroCard";
import LearningCard from "@/components/LearningCard";
import ScenicCard from "@/components/ScenicCard";
import { Link } from "react-router";

import { MdOutlineWatchLater } from "react-icons/md";
import { IoCheckmark } from "react-icons/io5";
import { IoCalendarNumber } from "react-icons/io5";
import { FaTrain } from "react-icons/fa6";

const Dashboard = () => {
  return (
    <main>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 space-y-6">
        <HeroCard />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card
            title="Saved Journeys"
            number="2"
            text="In browser LocalStorage"
            icon={<FaTrain />}
          />
          <Card
            title="Total Travel Time"
            number="1h 45m"
            text="105 total minutes"
            icon={<MdOutlineWatchLater />}
          />

          <Card
            title="Completed"
            number="1"
            text="50% of total trips"
            icon={<IoCheckmark />}
          />
          <Card
            title="Upcoming"
            number="1"
            text=" Ready to board"
            icon={<IoCalendarNumber />}
          />

          {/* <!-- Total Travel Time --> */}
          {/* <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card">
            <div className="absolute top-0 left-0 right-0 h-1   bg-amber-500"></div>
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider">
              <span>Total Travel Time</span>
              <span className="rounded-xl bg-amber-50 p-2 text-amber-600 font-bold">
                ⏱
              </span>
            </div>
            <p className="mt-2 text-3xl font-extrabold text-slate-900 tracking-tight">
              1h 45m
            </p>
            <p className="text-xs text-slate-400 mt-1 font-medium">
              105 total minutes
            </p>
          </div> */}

          {/* <!-- Completed Trips --> */}
          {/* <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card">
            <div className="absolute top-0 left-0 right-0 h-1   bg-teal-500"></div>
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider">
              <span>Completed</span>
              <span className="rounded-xl bg-emerald-50 p-2 text-emerald-600 font-bold">
                ✓
              </span>
            </div>
            <p className="mt-2 text-3xl font-extrabold text-emerald-600 tracking-tight">
              1
            </p>
            <p className="text-xs text-slate-400 mt-1 font-medium">
              50% of total trips
            </p>
          </div> */}

          {/* <!-- Planned Trips --> */}
          {/* <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card">
            <div className="absolute top-0 left-0 right-0 h-1   bg-indigo-500"></div>
            <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider">
              <span>Upcoming</span>
              <span className="rounded-xl bg-blue-50 p-2 text-blue-600 font-bold">
                📅
              </span>
            </div>
            <p className="mt-2 text-3xl font-extrabold text-blue-600 tracking-tight">
              1
            </p>
            <p className="text-xs text-slate-400 mt-1 font-medium">
              Ready to board
            </p>
          </div> */}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* <!-- Recent Journeys (2 cols) --> */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card lg:col-span-2">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Recent Journeys
                </h3>
                <p className="text-xs text-slate-500">
                  Your latest saved train trips
                </p>
              </div>
              <Link
                to="/my-journey"
                className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 hover:bg-primary-50 hover:text-primary transition"
              >
                View All (2) →
              </Link>
            </div>

            <div className="mt-3 divide-y divide-slate-100">
              {/* <!-- Item 1 --> */}
              <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 hover:bg-slate-50/60 p-2.5 rounded-xl transition">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-extrabold text-slate-900">
                      Zürich HB
                    </span>
                    <span className="text-primary font-bold">→</span>
                    <span className="text-sm font-extrabold text-slate-900">
                      Bern
                    </span>
                    <span className="rounded bg-slate-100 border border-slate-200 px-1.5 py-0.2 text-[10px] font-bold text-slate-700">
                      IC 1
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 font-medium">
                    14:32 • Mon, 15 Oct • ⏱ 56 min •
                    <span className="text-emerald-600 font-semibold">
                      Direct
                    </span>
                    • Pl. 31
                  </p>
                </div>
                <span className="self-start sm:self-auto rounded-full bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 text-xs font-bold">
                  ⏳ Planned
                </span>
              </div>

              {/* <!-- Item 2 --> */}
              <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 hover:bg-slate-50/60 p-2.5 rounded-xl transition">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-extrabold text-slate-900">
                      Genève
                    </span>
                    <span className="text-primary font-bold">→</span>
                    <span className="text-sm font-extrabold text-slate-900">
                      Lausanne
                    </span>
                    <span className="rounded bg-slate-100 border border-slate-200 px-1.5 py-0.2 text-[10px] font-bold text-slate-700">
                      IR 90
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 font-medium">
                    09:15 • Sun, 14 Oct • ⏱ 49 min •
                    <span className="text-emerald-600 font-semibold">
                      Direct
                    </span>
                    • Pl. 4
                  </p>
                </div>
                <span className="self-start sm:self-auto rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 text-xs font-bold">
                  ✓ Completed
                </span>
              </div>
            </div>
          </div>

          {/* <!-- Quick Route Shortcuts right one --> */}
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

            {/* <!-- Learning Card --> */}

            <LearningCard />
          </div>
        </div>
      </div>
    </main>
  );
};

export default Dashboard;
