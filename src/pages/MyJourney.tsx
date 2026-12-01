import JourneyCard from "@/components/JourneyCard";
import { Plus } from "lucide-react";
import { FaRegTrashAlt } from "react-icons/fa";
import { Link } from "react-router";

const MyJourney = () => {
  return (
    <main className="flex-1 bg-slate-50 py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 space-y-6">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  My Saved Journeys
                </h2>
                <span className="rounded-full px-2.5 py-0.5 text-xs font-bold bg-[#FDF2F4] text-[#902D41]">
                  2 Trips
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-slate-500">
                Personal travel journal stored safely in browser LocalStorage.
                No database or account required.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/plan-journey"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#942B43] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-primary-dark transition active:scale-95"
              >
                <Plus size={19} strokeWidth={2} />
                <span>Plan New Trip</span>
              </Link>

              <button className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-red-50 hover:text-red-700 transition cursor-pointer">
                <FaRegTrashAlt />
                <span>Clear All</span>
              </button>
            </div>
          </div>

          {/* <!-- Filter Navigation Tabs --> */}
          <div className="mt-6 flex flex-wrap items-center gap-2 pt-4 border-t border-slate-100 ">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-2">
              Filter:
            </span>
            <button className="rounded-xl px-3.5 py-1.5 text-xs font-bold bg-slate-900 text-white shadow-xs cursor-pointer">
              All Trips (2)
            </button>
            <button className="rounded-xl px-3.5 py-1.5 text-xs font-bold bg-blue-50 text-blue-700 hover:bg-blue-100 cursor-pointer">
              Planned (1)
            </button>
            <button className="rounded-xl px-3.5 py-1.5 text-xs font-bold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 cursor-pointer">
              Completed (1)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Saved Journey Cards  */}

          <JourneyCard />

          {/* <!-- Saved Journey Card 2 (Completed) --> */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card hover:shadow-card-hover transition-all">
            {/* <!-- Accent Top Strip --> */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-emerald-500 to-teal-400"></div>

            <div>
              {/* <!-- Route & Status Pill --> */}
              <div className="flex items-start justify-between gap-3 pt-1">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Route
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                    Genève <span className="text-primary font-light">→</span>{" "}
                    Lausanne
                  </h3>
                </div>

                <button className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-xs">
                  <span>✓</span>
                  <span>Completed</span>
                </button>
              </div>

              {/* <!-- Schedule Grid --> */}
              <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5 text-xs">
                <div>
                  <p className="text-slate-400 font-semibold text-[11px] uppercase tracking-wider">
                    Departure
                  </p>
                  <p className="mt-1 text-base font-extrabold text-slate-900">
                    09:15
                  </p>
                  <p className="text-[11px] text-slate-500 font-medium">
                    Sun, 14 Oct{" "}
                    <span className="font-bold text-slate-700">• Pl. 4</span>
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 font-semibold text-[11px] uppercase tracking-wider">
                    Arrival
                  </p>
                  <p className="mt-1 text-base font-extrabold text-slate-900">
                    10:04
                  </p>
                  <p className="text-[11px] text-slate-500 font-medium">
                    Sun, 14 Oct{" "}
                    <span className="font-bold text-slate-700">• Pl. 2</span>
                  </p>
                </div>
              </div>

              {/* <!-- Metadata Badges --> */}
              <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-lg bg-slate-100 border border-slate-200 px-2.5 py-0.5 font-bold text-slate-700">
                  ⏱ 49 min
                </span>
                <span className="rounded-lg bg-slate-100 border border-slate-200 px-2.5 py-0.5 font-medium text-slate-600">
                  Direct Train
                </span>
                <span className="rounded-lg bg-primary-50 border border-primary-200 px-2 py-0.5 font-bold text-primary">
                  IR 90
                </span>
              </div>

              {/* <!-- Notes Box --> */}
              <div className="mt-4">
                <div className="flex items-start justify-between rounded-xl bg-slate-50/80 p-2.5 text-xs text-slate-700 border border-slate-100">
                  <span className="font-medium">
                    📝 Beautiful scenic ride along Lake Geneva
                  </span>
                  <span className="text-slate-400 text-xs">Edit</span>
                </div>
              </div>
            </div>

            {/* <!-- Card Actions Footer --> */}
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs">
              <button className="font-bold text-primary hover:text-primary-dark transition">
                Mark as Planned ⏳
              </button>
              <button className="inline-flex items-center gap-1 font-semibold text-slate-400 hover:text-red-600 transition">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
                <span>Remove</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default MyJourney;
