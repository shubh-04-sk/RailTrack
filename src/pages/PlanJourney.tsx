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
