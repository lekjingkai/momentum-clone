import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useLocalStorage } from "./useLocalStorage";

describe("useLocalStorage", () => {
  it("reads plain strings stored by the old version of the app", () => {
    localStorage.setItem("name", "Jing Kai");
    const { result } = renderHook(() => useLocalStorage("name", ""));
    expect(result.current[0]).toBe("Jing Kai");
  });

  it("keeps a numeric-looking legacy name as a string", () => {
    localStorage.setItem("name", "123");
    const { result } = renderHook(() => useLocalStorage("name", ""));
    expect(result.current[0]).toBe("123");
  });

  it("falls back on corrupt JSON", () => {
    localStorage.setItem("todo", "{not json");
    const { result } = renderHook(() => useLocalStorage<string[]>("todo", []));
    expect(result.current[0]).toEqual([]);
  });

  it("persists updates and removes the key when set to null", () => {
    const { result } = renderHook(() => useLocalStorage<{ goal: string } | null>("todaygoal", null));
    act(() => result.current[1]({ goal: "ship it" }));
    expect(localStorage.getItem("todaygoal")).toBe('{"goal":"ship it"}');
    act(() => result.current[1](null));
    expect(localStorage.getItem("todaygoal")).toBeNull();
  });
});
