const Card = (props: any) => {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card">
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#902D41] "></div>
      <div className="flex items-center justify-between text-slate-400 text-xs font-bold uppercase tracking-wider">
        {/* <span>Saved Journeys</span> */}
        <span>{props.title} </span>
        <span className="rounded-xl bg-primary-50 p-2  font-bold bg-[#f4f4f4]">
          {/* 🚆 */}
          {props.icon}
        </span>
      </div>
      <p className="mt-2 text-3xl font-extrabold text-slate-900 tracking-tight">
        {/* 2 */}
        {props.number}
      </p>
      <p className="text-xs text-slate-400 mt-1 font-medium">
        {/* In browser LocalStorage */}
        {props.text}
      </p>
    </div>
  );
};

export default Card;
