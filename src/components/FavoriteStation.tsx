const FavoriteStation = () => {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card">
      <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
        <span>Favorite Station Hubs</span>
        <span className="text-amber-500">✨</span>
      </h3>
      <p className="mt-0.5 text-xs text-slate-500">
        Your most frequently visited railway stations
      </p>

      <div className="mt-5 space-y-3.5">
        {/* <!-- Top Departure --> */}
        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/80 p-4">
          <div className="flex items-center gap-3.5">
            <span className="rounded-xl bg-primary-50 p-2.5 text-primary font-bold">
              🚉
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Top Departure Hub
              </p>
              <p className="text-sm font-extrabold text-slate-900 mt-0.5">
                Zürich HB
              </p>
            </div>
          </div>
          <span className="rounded-lg bg-white border border-slate-200 px-3 py-1 text-xs font-bold text-slate-800 shadow-xs">
            1 departure
          </span>
        </div>

        {/* <!-- Top Arrival --> */}
        <div className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/80 p-4">
          <div className="flex items-center gap-3.5">
            <span className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600 font-bold">
              🎯
            </span>
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Top Destination
              </p>
              <p className="text-sm font-extrabold text-slate-900 mt-0.5">
                Bern
              </p>
            </div>
          </div>
          <span className="rounded-lg bg-white border border-slate-200 px-3 py-1 text-xs font-bold text-slate-800 shadow-xs">
            1 arrival
          </span>
        </div>
      </div>
    </div>
  );
};

export default FavoriteStation;
