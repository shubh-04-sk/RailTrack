import { LuMoveRight } from "react-icons/lu";

interface ScenicCardProps {
  station: string;
  train: string;
}

const ScenicCard = ({ station, train }: ScenicCardProps) => {
  return (
    <>
      <div>
        <p className="font-bold text-slate-800 transition group-hover:text-[#902D41]">
          {station}
        </p>

        <p className="mt-0.5 text-[11px] text-slate-400">{train}</p>
      </div>

      <span className="flex items-center gap-1 font-bold text-[#902D41] transition-transform group-hover:translate-x-1">
        Search
        <LuMoveRight size={15} />
      </span>
    </>
  );
};

export default ScenicCard;
