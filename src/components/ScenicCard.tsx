import { LuMoveRight } from "react-icons/lu";

const ScenicCard = (props: any) => {
  return (
    <>
      <div>
        <p className="font-bold text-slate-800 group-hover:text-[#902D41]  transition">
          {props.station}
        </p>
        <p className="text-[11px] text-slate-400 mt-0.5">{props.train}</p>
      </div>
      <span className="font-bold text-[#902D41] group-hover:translate-x-1 transition-transform">
        Search
        <LuMoveRight />
      </span>
    </>
  );
};

export default ScenicCard;
