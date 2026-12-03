import { useState } from "react";
import { Link } from "react-router";
import { Plus, Trash2 } from "lucide-react";

import JourneyCard from "@/components/JourneyCard";
import EmptyJourneys from "@/components/EmptyJourneys";
import useLocalStorage from "@/hooks/useLocalStorage";

import type { SavedJourney } from "@/types/journey";

const STORAGE_KEY = "railtrack_saved_journeys";

type FilterType = "all" | "planned" | "completed";

const MyJourney = () => {
  const [savedJourneys, setSavedJourneys] = useLocalStorage<SavedJourney[]>(
    STORAGE_KEY,
    []
  );

  const [activeFilter, setActiveFilter] = useState<FilterType>("all");

  const totalTrips = savedJourneys.length;

  const plannedCount = savedJourneys.filter(
    (journey) => journey.status === "planned"
  ).length;

  const completedCount = savedJourneys.filter(
    (journey) => journey.status === "completed"
  ).length;

  const filteredJourneys = savedJourneys.filter((journey) => {
    if (activeFilter === "all") return true;
    return journey.status === activeFilter;
  });

  const handleStatusChange = (id: string) => {
    setSavedJourneys((previousJourneys) =>
      previousJourneys.map((journey) =>
        journey.id === id
          ? {
              ...journey,
              status: journey.status === "planned" ? "completed" : "planned",
            }
          : journey
      )
    );
  };

  const handleEditNotes = (id: string, currentNotes: string) => {
    const updatedNotes = window.prompt(
      "Edit your journey notes:",
      currentNotes
    );

    if (updatedNotes === null) return;

    setSavedJourneys((previousJourneys) =>
      previousJourneys.map((journey) =>
        journey.id === id ? { ...journey, notes: updatedNotes } : journey
      )
    );
  };

  const handleDelete = (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this journey?"
    );

    if (!confirmDelete) return;

    setSavedJourneys((previousJourneys) =>
      previousJourneys.filter((journey) => journey.id !== id)
    );
  };

  const handleClearAll = () => {
    if (savedJourneys.length === 0) return;

    const confirmClear = window.confirm(
      "Are you sure you want to delete all saved journeys?"
    );

    if (!confirmClear) return;

    setSavedJourneys([]);
  };

  return (
    <main className="flex-1  py-6">
      <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 md:px-8">
        <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                  My Saved Journeys
                </h2>

                <span className="rounded-full bg-[#FDF2F4] px-2.5 py-0.5 text-xs font-bold text-[#902D41]">
                  {savedJourneys.length} Trips
                </span>
              </div>

              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Your personal travel journal stored in browser LocalStorage.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link
                to="/plan-journey"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#942B43] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#762437]"
              >
                <Plus size={19} />
                Plan New Trip
              </Link>

              <button
                onClick={handleClearAll}
                disabled={savedJourneys.length === 0}
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 size={15} />
                Clear All
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
            <span className="mr-2 text-xs font-bold uppercase tracking-wider text-slate-400">
              Filter:
            </span>

            {[
              { value: "all", label: "All Trips", count: savedJourneys.length },
              { value: "planned", label: "Planned", count: plannedCount },
              { value: "completed", label: "Completed", count: completedCount },
            ].map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value as FilterType)}
                className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                  activeFilter === filter.value
                    ? "bg-slate-900 text-white shadow-xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {filter.label} ({filter.count})
              </button>
            ))}
          </div>
        </section>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filteredJourneys.length > 0 ? (
            filteredJourneys.map((journey) => (
              <JourneyCard
                key={journey.id}
                journey={journey}
                onEditNotes={handleEditNotes}
                onToggleStatus={handleStatusChange}
                onDelete={handleDelete}
              />
            ))
          ) : (
            <div className="lg:col-span-2">
              <EmptyJourneys
                title={
                  totalTrips === 0
                    ? "No journeys saved yet"
                    : `No ${activeFilter} journeys`
                }
                description={
                  totalTrips === 0
                    ? "Search for train connections and save your favourite journeys here."
                    : `You don't have any ${activeFilter} journeys at the moment.`
                }
              />
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default MyJourney;
