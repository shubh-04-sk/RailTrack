import axios from "axios";
import type { Station, Connection } from "../types/journey";

const transportAPI = axios.create({
  baseURL: "https://transport.opendata.ch/v1",
});

export const getStations = async (query: string): Promise<Station[]> => {
  const response = await transportAPI.get("/locations", {
    params: {
      query,
      type: "station",
    },
  });

  return response.data.stations ?? [];
};

export const getConnections = async (
  from: string,
  to: string,
  date: string,
  time: string
): Promise<Connection[]> => {
  const response = await transportAPI.get("/connections", {
    params: {
      from,
      to,
      date,
      time,
      limit: 5,
    },
  });

  return response.data.connections ?? [];
};
