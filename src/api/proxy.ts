import { fetchJson } from "./fetchJson";

// Calls the Cloudflare Worker in worker/, which holds the API keys.
export async function fetchFromProxy<T>(path: string, signal?: AbortSignal): Promise<T> {
  const base = import.meta.env.VITE_API_BASE;
  if (!base) throw new Error("VITE_API_BASE is not set");
  return fetchJson<T>(`${base.replace(/\/$/, "")}${path}`, { signal });
}
