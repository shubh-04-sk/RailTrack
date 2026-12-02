import { useState } from "react";
import FindTrain from "@/components/FindTrain";
import ConnectionCard from "@/components/ConnectionCard";
import { getConnections } from "@/api/transportApi";
import useLocalStorage from "@/hooks/useLocalStorage";
import type { Connection, SavedJourney } from "@/types/journey";

const STORAGE_KEY = "railtrack_saved_journeys";

const getDurationMinutes = (duration: string) => {
  const match = duration.match(/(\d+)d(\d+):(\d+):(\d+)/);

  if (!match) return 0;

  const days = Number(match[1]);
  const hours = Number(match[2]);
  const minutes = Number(match[3]);

  return days * 1440 + hours * 60 + minutes;
};

const PlanJourney = () => {
  const [connections, setConnections] = useState<Connection[]>([]);
  const [savedJourneys, setSavedJourneys] = useLocalStorage<SavedJourney[]>(
    STORAGE_KEY,
    []
  );

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (
    from: string,
    to: string,
    date: string,
    time: string
  ) => {
    try {
      setIsLoading(true);
      setErrorMessage("");
      setConnections([]);
      setHasSearched(true);

      const results = await getConnections(from, to, date, time);
      setConnections(results);

      if (results.length === 0) {
        setErrorMessage(
          "No train connections found. Try another time or station."
        );
      }
    } catch (error) {
      console.error("Connection search failed:", error);
      setErrorMessage("Unable to fetch train connections. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveJourney = (connection: Connection) => {
    const departure = connection.from.departure;

    if (!departure) return;

    const alreadySaved = savedJourneys.some(
      (journey) =>
        journey.fromStation === connection.from.station.name &&
        journey.toStation === connection.to.station.name &&
        journey.departure === departure
    );

    if (alreadySaved) return;

    const newJourney: SavedJourney = {
      id: `journey_${Date.now()}`,
      fromStation: connection.from.station.name,
      toStation: connection.to.station.name,
      departure,
      arrival: connection.to.arrival || "",
      departurePlatform: connection.from.platform || null,
      arrivalPlatform: connection.to.platform || null,
      duration: connection.duration,
      durationMinutes: getDurationMinutes(connection.duration),
      transfers: connection.transfers,
      products: connection.products || [],
      status: "planned",
      notes: "",
      savedAt: new Date().toISOString(),
    };

    setSavedJourneys((previous) => [...previous, newJourney]);
  };

  const isJourneySaved = (connection: Connection) => {
    return savedJourneys.some(
      (journey) =>
        journey.fromStation === connection.from.station.name &&
        journey.toStation === connection.to.station.name &&
        journey.departure === connection.from.departure
    );
  };

  return (
    <div className="space-y-8">
      <FindTrain onSearch={handleSearch} />

      {isLoading && (
        <div className="py-10 text-center">
          <p className="font-semibold text-slate-700">Searching...</p>
          <p className="mt-1 text-sm text-slate-500">
            Finding available train connections
          </p>
        </div>
      )}

      {!isLoading && errorMessage && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {errorMessage}
        </div>
      )}

      {!isLoading && connections.length > 0 && (
        <section className="space-y-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Available Train Connections
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {connections.length} connections found
            </p>
          </div>

          {connections.map((connection, index) => (
            <ConnectionCard
              key={`${connection.from.departure}-${index}`}
              connection={connection}
              onSave={handleSaveJourney}
              isSaved={isJourneySaved(connection)}
            />
          ))}
        </section>
      )}

      {!isLoading && !errorMessage && !hasSearched && (
        <div className="py-8 text-center text-sm text-slate-500">
          Enter your departure and arrival stations to find train connections.
        </div>
      )}
    </div>
  );
};

export default PlanJourney;

// import FindTrain from "@/components/FindTrain";
// import { GoDot, GoDotFill } from "react-icons/go";

// const PlanJourney = () => {
//   return (
//     <main className="flex-1 bg-slate-50 py-6">
//       <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8 space-y-6">
//         {/* <!-- Search Form Card --> */}

//         <FindTrain
//           onSearch={(from, to, date, time) => {
//             console.log({ from, to, date, time });
//           }}
//         />

//         {/* <!-- Connection Search Results Section --> */}
//         <div className="rounded-2xl border border-slate-200/80 bg-white shadow-card overflow-hidden">
//           <div className="border-b border-slate-100 p-5 flex items-center justify-between bg-slate-50/50">
//             <div>
//               <h3 className="text-base font-extrabold text-slate-900">
//                 Available Train Connections
//               </h3>
//               <p className="text-xs text-slate-500 mt-0.5">
//                 Found connections from Zürich HB to Bern
//               </p>
//             </div>
//             <span className="rounded-full bg-slate-200/80 px-2.5 py-0.5 text-xs font-bold text-slate-700">
//               3 Routes Found
//             </span>
//           </div>

//           <div className="divide-y divide-slate-100">
//             {/* <!-- Connection 1 --> */}

//             <div className="p-5 hover:bg-slate-50/80 transition-colors">
//               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//                 <div className="flex items-center gap-6 flex-1">
//                   {/* <!-- Departure --> */}
//                   <div className="min-w-17.5">
//                     <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
//                       14:32
//                     </span>
//                     <p className="text-xs font-semibold text-slate-600">
//                       Zürich HB
//                     </p>
//                     <span className="inline-block mt-0.5 rounded bg-slate-100 px-1.5 py-0.2 text-[10px] font-bold text-slate-600">
//                       Pl. 31
//                     </span>
//                   </div>

//                   {/* <!-- Track Timeline --> */}
//                   <div className="flex-1 flex flex-col items-center px-2">
//                     <span className="text-[11px] font-semibold text-slate-500 mb-1">
//                       ⏱ 56 min
//                     </span>
//                     <div className="relative w-full flex items-center">
//                       {/* <div className="absolute left-0 h-2 w-2 rounded-full border-2 border-primary bg-white"></div> */}
//                       <GoDot className="text-[#902D41]" />
//                       <div className="h-0.5 w-full bg-slate-200"></div>
//                       {/* <div className="absolute right-0 h-2 w-2 rounded-full border-2 border-primary bg-primary"></div> */}
//                       <GoDotFill className="text-[#902D41]" />
//                     </div>
//                     <span className="text-[11px] font-semibold text-emerald-600 mt-1">
//                       Direct
//                     </span>
//                   </div>

//                   {/* <!-- Arrival --> */}
//                   <div className="min-w-17.5">
//                     <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
//                       15:28
//                     </span>
//                     <p className="text-xs font-semibold text-slate-600">Bern</p>
//                     <span className="inline-block mt-0.5 rounded bg-slate-100 px-1.5 py-0.2 text-[10px] font-bold text-slate-600">
//                       Pl. 6
//                     </span>
//                   </div>
//                 </div>

//                 <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0">
//                   <span className="rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 text-xs font-bold text-slate-700">
//                     IC 1
//                   </span>
//                   <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
//                     <svg
//                       className="h-4 w-4 text-emerald-600"
//                       fill="currentColor"
//                       viewBox="0 0 20 20"
//                     >
//                       <path
//                         fill-rule="evenodd"
//                         d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
//                         clip-rule="evenodd"
//                       />
//                     </svg>
//                     Saved
//                   </span>
//                 </div>
//               </div>
//             </div>

//             {/* <!-- Connection 2 --> */}
//             <div className="p-5 hover:bg-slate-50/80 transition-colors">
//               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//                 <div className="flex items-center gap-6 flex-1">
//                   {/* <!-- Departure --> */}
//                   <div className="min-w-17.5">
//                     <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
//                       14:45
//                     </span>
//                     <p className="text-xs font-semibold text-slate-600">
//                       Zürich HB
//                     </p>
//                     <span className="inline-block mt-0.5 rounded bg-slate-100 px-1.5 py-0.2 text-[10px] font-bold text-slate-600">
//                       Pl. 18
//                     </span>
//                   </div>

//                   {/* <!-- Track Timeline --> */}
//                   <div className="flex-1 flex flex-col items-center px-2">
//                     <span className="text-[11px] font-semibold text-slate-500 mb-1">
//                       ⏱ 1h 14m
//                     </span>
//                     <div className="relative w-full flex items-center">
//                       <div className="h-0.5 w-full bg-slate-200"></div>
//                       <div className="absolute left-0 h-2 w-2 rounded-full border-2 border-primary bg-white"></div>
//                       <div className="absolute left-1/2 -translate-x-1/2 rounded-full bg-amber-100 border border-amber-300 px-1.5 py-0.2 text-[10px] font-bold text-amber-800">
//                         1 chg
//                       </div>
//                       <div className="absolute right-0 h-2 w-2 rounded-full border-2 border-primary bg-primary"></div>
//                     </div>
//                     <span className="text-[11px] font-medium text-slate-400 mt-1">
//                       1 transfer (Olten)
//                     </span>
//                   </div>

//                   {/* <!-- Arrival --> */}
//                   <div className="min-w-17.5">
//                     <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
//                       15:59
//                     </span>
//                     <p className="text-xs font-semibold text-slate-600">Bern</p>
//                     <span className="inline-block mt-0.5 rounded bg-slate-100 px-1.5 py-0.2 text-[10px] font-bold text-slate-600">
//                       Pl. 3
//                     </span>
//                   </div>
//                 </div>

//                 <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0">
//                   <span className="rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 text-xs font-bold text-slate-700">
//                     IR 37
//                   </span>
//                   <button className="rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition active:scale-95 cursor-pointer">
//                     Save Journey
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* <!-- Connection 3 --> */}
//             <div className="p-5 hover:bg-slate-50/80 transition-colors">
//               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//                 <div className="flex items-center gap-6 flex-1">
//                   {/* <!-- Departure --> */}
//                   <div className="min-w-17.5">
//                     <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
//                       15:02
//                     </span>
//                     <p className="text-xs font-semibold text-slate-600">
//                       Zürich HB
//                     </p>
//                     <span className="inline-block mt-0.5 rounded bg-slate-100 px-1.5 py-0.2 text-[10px] font-bold text-slate-600">
//                       Pl. 32
//                     </span>
//                   </div>

//                   {/* <!-- Track Timeline --> */}
//                   <div className="flex-1 flex flex-col items-center px-2">
//                     <span className="text-[11px] font-semibold text-slate-500 mb-1">
//                       ⏱ 58 min
//                     </span>
//                     <div className="relative w-full flex items-center">
//                       <div className="h-0.5 w-full bg-slate-200"></div>
//                       <div className="absolute left-0 h-2 w-2 rounded-full border-2 border-primary bg-white"></div>
//                       <div className="absolute right-0 h-2 w-2 rounded-full border-2 border-primary bg-primary"></div>
//                     </div>
//                     <span className="text-[11px] font-semibold text-emerald-600 mt-1">
//                       Direct
//                     </span>
//                   </div>

//                   {/* <!-- Arrival --> */}
//                   <div className="min-w-17.5">
//                     <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
//                       16:00
//                     </span>
//                     <p className="text-xs font-semibold text-slate-600">Bern</p>
//                     <span className="inline-block mt-0.5 rounded bg-slate-100 px-1.5 py-0.2 text-[10px] font-bold text-slate-600">
//                       Pl. 7
//                     </span>
//                   </div>
//                 </div>

//                 <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0">
//                   <span className="rounded-md bg-slate-100 border border-slate-200 px-2 py-0.5 text-xs font-bold text-slate-700">
//                     IC 8
//                   </span>
//                   <button className="rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition active:scale-95 cursor-pointer">
//                     Save Journey
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// };

// export default PlanJourney;
