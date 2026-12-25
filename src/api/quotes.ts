import { fetchFromProxy } from "./proxy";

export interface Quote {
  content: string;
  url: string;
  originator: { name: string };
}

export function fetchRandomQuote(signal?: AbortSignal): Promise<Quote> {
  return fetchFromProxy<Quote>("/quote", signal);
}
