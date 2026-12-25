// Fetches a URL and parses the JSON body, throwing on network or HTTP errors
// so callers only have to handle a single failure path.
export async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  if (!res.ok) {
    throw new Error(`Request to ${url} failed with status ${res.status}`);
  }
  return (await res.json()) as T;
}
