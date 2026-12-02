import { useState } from "react";
// import { FaLocationDot } from "react-icons/fa6";
import { IoSearch } from "react-icons/io5";
import { LuArrowLeftRight } from "react-icons/lu";
import StationInput from "./StationInput";

interface FindTrainProps {
  onSearch: (from: string, to: string, date: string, time: string) => void;
}

const getCurrentDateTime = () => {
  const now = new Date();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);

  return localDate.toISOString().slice(0, 16);
};

const FindTrain = ({ onSearch }: FindTrainProps) => {
  const [fromStation, setFromStation] = useState("Zürich HB");
  const [toStation, setToStation] = useState("Bern");
  const [departureDateTime, setDepartureDateTime] = useState(
    getCurrentDateTime()
  );

  const handleSwap = () => {
    setFromStation(toStation);
    setToStation(fromStation);
  };

  const handleQuickSelect = (station: string) => {
    setFromStation(station);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!fromStation.trim() || !toStation.trim()) return;

    const [date, time] = departureDateTime.split("T");

    onSearch(fromStation, toStation, date, time);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-slate-900 ">
            Find Train Connections
            <span className="rounded-full  px-3 py-1 text-xs font-semibold text-[#902D41] bg-[#FDF2F4] ml-4">
              Live SBB Timetable
            </span>
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Search live train connections
          </p>
        </div>
        <div className="mb-5 flex flex-wrap gap-2">
          <span className="text-slate-500">✨ Quick:</span>
          {["Zürich HB", "Bern", "Genève", "Basel SBB"].map((station) => (
            <button
              key={station}
              type="button"
              onClick={() => handleQuickSelect(station)}
              className="rounded-full border border-slate-200 px-3 py-1.5 text-xs text-slate-600 hover:border-[#902D41] hover:text-[#902D41]"
            >
              {station}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-end gap-3 md:flex-row">
        <StationInput
          label="Departure Station"
          placeholder="Enter departure station"
          value={fromStation}
          onChange={setFromStation}
        />

        <button
          type="button"
          onClick={handleSwap}
          aria-label="Swap stations"
          className="group rounded-full border border-slate-200 bg-white p-2.5 text-slate-500 shadow-sm transition  hover:bg-[#FDF2F4] hover:text-[#902D41]  hover:scale-110 active:scale-95 cursor-pointer "
        >
          <LuArrowLeftRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180" />
        </button>

        <StationInput
          label="Arrival Station"
          placeholder="Enter arrival station"
          value={toStation}
          onChange={setToStation}
        />
      </div>

      <div className="mt-5">
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Departure Date & Time
        </label>

        <input
          type="datetime-local"
          value={departureDateTime}
          onChange={(e) => setDepartureDateTime(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#902D41]"
        />
      </div>

      <button
        type="submit"
        disabled={!fromStation.trim() || !toStation.trim()}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#902D41] px-5 py-3 font-semibold text-white transition hover:bg-[#762437] disabled:cursor-not-allowed disabled:opacity-50"
      >
        <IoSearch />
        Find Journey
      </button>
    </form>
  );
};

export default FindTrain;
