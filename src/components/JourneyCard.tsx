import { FaRegTrashAlt } from "react-icons/fa";

const JourneyCard = () => {
  return (
    <>
      <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card hover:shadow-card-hover transition-all">
        {/* <!-- Accent Top Strip --> */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-blue-500 to-indigo-500"></div>

        <div>
          {/* <!-- Route & Status Pill --> */}
          <div className="flex items-start justify-between gap-3 pt-1">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Route
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 leading-snug">
                Zürich HB <span className="text-primary font-light">→</span>{" "}
                Bern
              </h3>
            </div>

            <button className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200 shadow-xs cursor-pointer">
              <span>⏳</span>
              <span>Planned</span>
            </button>
          </div>

          {/* <!-- Schedule Grid --> */}
          <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5 text-xs">
            <div>
              <p className="text-slate-400 font-semibold text-[11px] uppercase tracking-wider">
                Departure
              </p>
              <p className="mt-1 text-base font-extrabold text-slate-900">
                14:32
              </p>
              <p className="text-[11px] text-slate-500 font-medium">
                Mon, 15 Oct{" "}
                <span className="font-bold text-slate-700">• Pl. 31</span>
              </p>
            </div>
            <div>
              <p className="text-slate-400 font-semibold text-[11px] uppercase tracking-wider">
                Arrival
              </p>
              <p className="mt-1 text-base font-extrabold text-slate-900">
                15:28
              </p>
              <p className="text-[11px] text-slate-500 font-medium">
                Mon, 15 Oct
                <span className="font-bold text-slate-700">• Pl. 6</span>
              </p>
            </div>
          </div>

          {/* <!-- Metadata Badges --> */}
          <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-lg bg-slate-100 border border-slate-200 px-2.5 py-0.5 font-bold text-slate-700">
              ⏱ 56 min
            </span>
            <span className="rounded-lg bg-slate-100 border border-slate-200 px-2.5 py-0.5 font-medium text-slate-600">
              Direct Train
            </span>
            <span className="rounded-lg bg-[#FDF2F4] text-[#902D41] border border-primary-200 px-2 py-0.5 font-bold ">
              IC 1
            </span>
          </div>

          {/* <!-- Notes Box --> */}
          <div className="mt-4">
            <div className="flex items-start justify-between rounded-xl bg-slate-50/80 p-2.5 text-xs text-slate-700 border border-slate-100">
              <span className="font-medium">
                📝 Seat 42, Car 4 (Window seat, quiet zone)
              </span>
              <span className="text-slate-400 text-xs">Edit</span>
            </div>
          </div>
        </div>

        {/* <!-- Card Actions Footer --> */}
        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs">
          <button className="font-bold text-[#942B43] hover:text-primary-dark transition cursor-pointer">
            Mark as Completed ✓
          </button>
          <button className="inline-flex items-center gap-1 font-semibold text-slate-400 hover:text-red-600 transition cursor-pointer">
            <FaRegTrashAlt />

            <span>Remove</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default JourneyCard;
