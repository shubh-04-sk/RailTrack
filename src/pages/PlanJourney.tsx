import { FaLocationDot } from "react-icons/fa6";
import { GoDot, GoDotFill } from "react-icons/go";
import { IoSearch } from "react-icons/io5";
import { LuArrowLeftRight } from "react-icons/lu";

const PlanJourney = () => {
  return (
    <main className="flex-1 bg-slate-50 py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 space-y-6">
        {/* <!-- Search Form Card --> */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 shadow-card">
          {/* <!-- Form Header --> */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-5 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <span>Find Train Connections</span>
                <span className="rounded-full  px-2 py-0.5 text-[11px] font-bold bg-[#FDF2F4] text-[#902D41]">
                  Live SBB Timetable
                </span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Real-time schedules from transport.opendata.ch API
              </p>
            </div>

            {/* <!-- Quick Chips --> */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1 sm:pt-0">
              <span className="text-[11px] font-semibold text-slate-400 mr-1 flex items-center gap-1 ">
                <span>✨</span> Quick:
              </span>
              <button className="rounded-lg border border-slate-200 bg-slate-50/80 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-[#FDF2F4] hover:text-[#902D41] cursor-pointer transition">
                Zürich HB
              </button>
              <button className="rounded-lg border border-slate-200 bg-slate-50/80 px-2.5 py-1 text-[11px] font-medium text-slate-700  hover:bg-[#FDF2F4] hover:text-[#902D41] cursor-pointer transition">
                Bern
              </button>
              <button className="rounded-lg border border-slate-200 bg-slate-50/80 px-2.5 py-1 text-[11px] font-medium text-slate-700  hover:bg-[#FDF2F4] hover:text-[#902D41] cursor-pointer transition">
                Genève
              </button>
              <button className="rounded-lg border border-slate-200 bg-slate-50/80 px-2.5 py-1 text-[11px] font-medium text-slate-700  hover:bg-[#FDF2F4] hover:text-[#902D41] cursor-pointer transition">
                Basel SBB
              </button>
            </div>
          </div>

          {/* <!-- Inputs Grid --> */}
          <div className="mt-6 grid w-full grid-cols-1 gap-5 lg:grid-cols-6 items-end">
            {/* <!-- Departure Station with Autocomplete Simulation --> */}
            <div className="col-span-1 lg:col-span-3 relative">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Departure Station
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <FaLocationDot />
                </div>
                <input
                  type="text"
                  value="Zürich HB"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-10 text-sm font-medium text-slate-900 shadow-xs focus:bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              {/* <!-- Autocomplete Preview Dropdown --> */}
              <div className="absolute z-30 mt-1 max-h-60 w-full overflow-auto rounded-xl border border-slate-200 bg-white py-1.5 text-sm shadow-xl hidden">
                <div className="cursor-pointer py-2 pl-3.5 pr-4 hover:bg-primary-50 flex items-center justify-between text-primary font-bold">
                  <span>🚉 Zürich HB</span>
                  <span>✓</span>
                </div>
                <div className="cursor-pointer py-2 pl-3.5 pr-4 hover:bg-slate-50 text-slate-700">
                  <span>🚉 Zürich Flughafen</span>
                </div>
                <div className="cursor-pointer py-2 pl-3.5 pr-4 hover:bg-slate-50 text-slate-700">
                  <span>🚉 Zürich Oerlikon</span>
                </div>
              </div>
            </div>

            {/* <!-- Swap Button (Desktop) --> */}
            <div className="hidden lg:flex items-center justify-center -mx-3 z-10">
              <button className="group rounded-full border border-slate-200 bg-white p-2.5 text-slate-500 shadow-sm transition  hover:bg-[#FDF2F4] hover:text-[#902D41]  hover:scale-110 active:scale-95 cursor-pointer">
                <LuArrowLeftRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180" />
              </button>
            </div>

            {/* <!-- Arrival Station --> */}
            <div className="col-span-1 lg:col-span-2">
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Arrival Station
                </label>
                <button className="text-xs font-semibold text-[#902D41] hover:text-primary-light cursor-pointer">
                  + Via
                </button>
              </div>
              <div className="relative">
                <div className=" absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 ">
                  <FaLocationDot />
                </div>
                <input
                  type="text"
                  value="Bern"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-10 text-sm font-medium text-slate-900 shadow-xs focus:bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            {/* <!-- Date & Time Row --> */}
            <div className="col-span-1 lg:col-span-3 flex flex-wrap items-center gap-3">
              <div className="flex-1 min-w-50">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Departure Date & Time
                </label>
                <input
                  type="datetime-local"
                  value="2026-10-15T14:30"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-3 text-sm font-medium text-slate-900 shadow-xs focus:bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div className="pt-5 flex items-center gap-2">
                <span className="rounded-lg  px-2.5 py-1 text-xs font-bold bg-[#FDF2F4] text-[#902D41]">
                  Dep
                </span>
              </div>
            </div>

            {/* <!-- Search Button --> */}
            <div className="col-span-1 lg:col-span-3">
              <button className="w-full rounded-xl bg-[#902D41] py-3 text-sm font-bold text-white shadow-md hover:bg-primary-dark transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer">
                <span className="mr-3 h-5 w-5 text-xl">
                  <IoSearch />
                </span>
                <span>Find Journey</span>
              </button>
            </div>
          </div>
        </div>

        {/* <!-- Connection Search Results Section --> */}
        <div className="rounded-2xl border border-slate-200/80 bg-white shadow-card overflow-hidden">
          <div className="border-b border-slate-100 p-5 flex items-center justify-between bg-slate-50/50">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Available Train Connections
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Found connections from Zürich HB to Bern
              </p>
            </div>
            <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 text-xs font-bold text-slate-700">
              3 Routes Found
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {/* <!-- Connection 1 --> */}

            <div className="p-5 hover:bg-slate-50/80 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-6 flex-1">
                  {/* <!-- Departure --> */}
                  <div className="min-w-17.5">
                    <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
                      14:32
                    </span>
                    <p className="text-xs font-semibold text-slate-600">
                      Zürich HB
                    </p>
                    <span className="inline-block mt-0.5 rounded bg-slate-100 px-1.5 py-0.2 text-[10px] font-bold text-slate-600">
                      Pl. 31
                    </span>
                  </div>

                  {/* <!-- Track Timeline --> */}
                  <div className="flex-1 flex flex-col items-center px-2">
                    <span className="text-[11px] font-semibold text-slate-500 mb-1">
                      ⏱ 56 min
                    </span>
                    <div className="relative w-full flex items-center">
                      {/* <div className="absolute left-0 h-2 w-2 rounded-full border-2 border-primary bg-white"></div> */}
                      <GoDot className="text-[#902D41]" />
                      <div className="h-0.5 w-full bg-slate-200"></div>
                      {/* <div className="absolute right-0 h-2 w-2 rounded-full border-2 border-primary bg-primary"></div> */}
                      <GoDotFill className="text-[#902D41]" />
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-600 mt-1">
                      Direct
                    </span>
                  </div>

                  {/* <!-- Arrival --> */}
                  <div className="min-w-17.5">
                    <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
                      15:28
                    </span>
                    <p className="text-xs font-semibold text-slate-600">Bern</p>
                    <span className="inline-block mt-0.5 rounded bg-slate-100 px-1.5 py-0.2 text-[10px] font-bold text-slate-600">
                      Pl. 6
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0">
                  <span className="rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 text-xs font-bold text-slate-700">
                    IC 1
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                    <svg
                      className="h-4 w-4 text-emerald-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    Saved
                  </span>
                </div>
              </div>
            </div>

            {/* <!-- Connection 2 --> */}
            <div className="p-5 hover:bg-slate-50/80 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-6 flex-1">
                  {/* <!-- Departure --> */}
                  <div className="min-w-17.5">
                    <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
                      14:45
                    </span>
                    <p className="text-xs font-semibold text-slate-600">
                      Zürich HB
                    </p>
                    <span className="inline-block mt-0.5 rounded bg-slate-100 px-1.5 py-0.2 text-[10px] font-bold text-slate-600">
                      Pl. 18
                    </span>
                  </div>

                  {/* <!-- Track Timeline --> */}
                  <div className="flex-1 flex flex-col items-center px-2">
                    <span className="text-[11px] font-semibold text-slate-500 mb-1">
                      ⏱ 1h 14m
                    </span>
                    <div className="relative w-full flex items-center">
                      <div className="h-0.5 w-full bg-slate-200"></div>
                      <div className="absolute left-0 h-2 w-2 rounded-full border-2 border-primary bg-white"></div>
                      <div className="absolute left-1/2 -translate-x-1/2 rounded-full bg-amber-100 border border-amber-300 px-1.5 py-0.2 text-[10px] font-bold text-amber-800">
                        1 chg
                      </div>
                      <div className="absolute right-0 h-2 w-2 rounded-full border-2 border-primary bg-primary"></div>
                    </div>
                    <span className="text-[11px] font-medium text-slate-400 mt-1">
                      1 transfer (Olten)
                    </span>
                  </div>

                  {/* <!-- Arrival --> */}
                  <div className="min-w-17.5">
                    <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
                      15:59
                    </span>
                    <p className="text-xs font-semibold text-slate-600">Bern</p>
                    <span className="inline-block mt-0.5 rounded bg-slate-100 px-1.5 py-0.2 text-[10px] font-bold text-slate-600">
                      Pl. 3
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0">
                  <span className="rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 text-xs font-bold text-slate-700">
                    IR 37
                  </span>
                  <button className="rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition active:scale-95 cursor-pointer">
                    Save Journey
                  </button>
                </div>
              </div>
            </div>

            {/* <!-- Connection 3 --> */}
            <div className="p-5 hover:bg-slate-50/80 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-6 flex-1">
                  {/* <!-- Departure --> */}
                  <div className="min-w-17.5">
                    <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
                      15:02
                    </span>
                    <p className="text-xs font-semibold text-slate-600">
                      Zürich HB
                    </p>
                    <span className="inline-block mt-0.5 rounded bg-slate-100 px-1.5 py-0.2 text-[10px] font-bold text-slate-600">
                      Pl. 32
                    </span>
                  </div>

                  {/* <!-- Track Timeline --> */}
                  <div className="flex-1 flex flex-col items-center px-2">
                    <span className="text-[11px] font-semibold text-slate-500 mb-1">
                      ⏱ 58 min
                    </span>
                    <div className="relative w-full flex items-center">
                      <div className="h-0.5 w-full bg-slate-200"></div>
                      <div className="absolute left-0 h-2 w-2 rounded-full border-2 border-primary bg-white"></div>
                      <div className="absolute right-0 h-2 w-2 rounded-full border-2 border-primary bg-primary"></div>
                    </div>
                    <span className="text-[11px] font-semibold text-emerald-600 mt-1">
                      Direct
                    </span>
                  </div>

                  {/* <!-- Arrival --> */}
                  <div className="min-w-17.5">
                    <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
                      16:00
                    </span>
                    <p className="text-xs font-semibold text-slate-600">Bern</p>
                    <span className="inline-block mt-0.5 rounded bg-slate-100 px-1.5 py-0.2 text-[10px] font-bold text-slate-600">
                      Pl. 7
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0">
                  <span className="rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 text-xs font-bold text-slate-700">
                    IC 8
                  </span>
                  <button className="rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition active:scale-95 cursor-pointer">
                    Save Journey
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default PlanJourney;
