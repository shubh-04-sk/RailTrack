import type { SavedJourney } from "@/types/journey";

export const calculateTravelAnalytics = (journeys: SavedJourney[]) => {
  const totalJourneys = journeys.length;

  const completedJourneys = journeys.filter(
    (journey) => journey.status === "completed"
  ).length;

  const plannedJourneys = journeys.filter(
    (journey) => journey.status === "planned"
  ).length;

  const totalDuration = journeys.reduce(
    (total, journey) => total + journey.durationMinutes,
    0
  );

  const directJourneys = journeys.filter(
    (journey) => journey.transfers === 0
  ).length;

  const transferJourneys = journeys.filter(
    (journey) => journey.transfers > 0
  ).length;

  return {
    totalJourneys,
    completedJourneys,
    plannedJourneys,
    totalDuration,
    directJourneys,
    transferJourneys,
  };
};
