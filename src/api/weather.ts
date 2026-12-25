import { fetchFromProxy } from "./proxy";

export interface CurrentWeather {
  name: string;
  main: { temp: number };
  weather: { icon: string; description: string }[];
}

export function fetchCurrentWeather(latitude: number, longitude: number, signal?: AbortSignal): Promise<CurrentWeather> {
  const params = new URLSearchParams({ lat: latitude.toFixed(4), lon: longitude.toFixed(4) });
  return fetchFromProxy<CurrentWeather>(`/weather?${params}`, signal);
}
