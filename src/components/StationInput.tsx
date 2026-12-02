import { useEffect, useState } from "react";
import { getStations } from "../api/transportApi";
import type { Station } from "../types/journey";
import { FaLocationDot } from "react-icons/fa6";

interface StationInputProps {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}

const StationInput = ({
  label,
  placeholder,
  value,
  onChange,
}: StationInputProps) => {
  const [suggestions, setSuggestions] = useState<Station[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setSuggestions([]);

    if (!isOpen || value.trim().length < 2) {
      setIsLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        setIsLoading(true);

        const stations = await getStations(value);
        setSuggestions(stations || []);
      } catch (error) {
        console.error("Station search failed:", error);
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [value, isOpen]);

  const handleSelect = (station: Station) => {
    onChange(station.name);
    setSuggestions([]);
    setIsOpen(false);
  };

  return (
    <div className="relative flex-1">
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label}
      </label>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#902D41]">
          <FaLocationDot />
        </div>
        <input
          type="text"
          value={value}
          placeholder={placeholder}
          onFocus={() => setIsOpen(true)}
          onBlur={() => {
            setIsOpen(false);
            setSuggestions([]);
          }}
          onChange={(e) => {
            onChange(e.target.value);
            setIsOpen(true);
          }}
          className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-10 text-sm font-medium text-slate-900 shadow-xs focus:bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      {isLoading && isOpen && (
        <p className="mt-1 text-xs text-slate-500">Searching stations...</p>
      )}

      {isOpen && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-60 overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg">
          {suggestions.map((station, index) => (
            <button
              key={station.id || `${station.name}-${index}`}
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => handleSelect(station)}
              className="block w-full border-b border-slate-100 px-4 py-3 text-left text-sm hover:bg-slate-50 last:border-0"
            >
              <span className="font-medium text-slate-800">{station.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default StationInput;
