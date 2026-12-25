import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => {
  cleanup();
  // the Worker tests run in Node, which has no browser storage
  if (typeof window !== "undefined") localStorage.clear();
});
