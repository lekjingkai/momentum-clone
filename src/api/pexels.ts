import { fetchFromProxy } from "./proxy";

export interface Photo {
  url: string;
  photographer: string;
  photographer_url: string;
  src: { large2x: string };
}

interface SearchResponse {
  photos?: Photo[];
}

export function randomItem<T>(items: readonly T[]): T | undefined {
  return items[Math.floor(Math.random() * items.length)];
}

// Returns a random landscape photo, or null if none could be fetched.
export async function fetchRandomPhoto(signal?: AbortSignal): Promise<Photo | null> {
  try {
    const data = await fetchFromProxy<SearchResponse>("/photo", signal);
    return randomItem(data.photos ?? []) ?? null;
  } catch (error) {
    if (signal?.aborted) throw error;
    return null;
  }
}
