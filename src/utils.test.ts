import { describe, expect, it } from "vitest";
import { formatClock, googleSearchUrl, greetingFor, isHttpUrl, shortenQuote } from "./utils";

describe("formatClock", () => {
  it("drops AM/PM and the leading zero", () => {
    expect(formatClock(new Date(2026, 0, 1, 9, 5))).toBe("9:05");
    expect(formatClock(new Date(2026, 0, 1, 0, 30))).toBe("12:30");
    expect(formatClock(new Date(2026, 0, 1, 23, 59))).toBe("11:59");
  });
});

describe("greetingFor", () => {
  it("picks the greeting for the time of day", () => {
    expect(greetingFor(0)).toBe("Good Morning");
    expect(greetingFor(12)).toBe("Good Afternoon");
    expect(greetingFor(18)).toBe("Good Evening");
  });
});

describe("googleSearchUrl", () => {
  it("encodes special characters", () => {
    expect(googleSearchUrl(" c++ & rust ")).toBe("https://www.google.com/search?q=c%2B%2B%20%26%20rust");
  });
});

describe("isHttpUrl", () => {
  it("accepts only http(s) URLs", () => {
    expect(isHttpUrl("https://example.com")).toBe(true);
    expect(isHttpUrl("http://example.com/path")).toBe(true);
    expect(isHttpUrl("javascript:alert(1)")).toBe(false);
    expect(isHttpUrl("example.com")).toBe(false);
  });
});

describe("shortenQuote", () => {
  it("truncates long quotes", () => {
    expect(shortenQuote("short")).toBe("short");
    expect(shortenQuote("a".repeat(300))).toBe(`${"a".repeat(250)}...`);
  });
});
