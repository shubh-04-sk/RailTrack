export interface Station {
  id?: string;
  name: string;
  [key: string]: unknown;
}

export interface ConnectionStation {
  station: Station;
  departure?: string;
  arrival?: string;
  platform?: string | null;
}

export interface Connection {
  from: ConnectionStation;
  to: ConnectionStation;
  duration: string;
  transfers: number;
  products?: string[];
}

export interface SavedJourney {
  id: string;
  fromStation: string;
  toStation: string;
  departure: string;
  arrival: string;
  departurePlatform: string | null;
  arrivalPlatform: string | null;
  duration: string;
  durationMinutes: number;
  transfers: number;
  products: string[];
  status: "planned" | "completed";
  notes: string;
  savedAt: string;
}
