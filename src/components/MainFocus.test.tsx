import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import MainFocus from "./MainFocus";

describe("MainFocus", () => {
  beforeEach(() => vi.useFakeTimers({ shouldAdvanceTime: true }));
  afterEach(() => vi.useRealTimers());

  it("enters, completes and clears a goal", async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<MainFocus />);

    await user.type(screen.getByLabelText("Main focus"), "Write tests{Enter}");
    act(() => vi.advanceTimersByTime(600));
    expect(screen.getByText("Write tests")).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("todaygoal")!)).toEqual({ goal: "Write tests", cleared: false });

    await user.click(screen.getByLabelText("Complete goal"));
    expect(JSON.parse(localStorage.getItem("todaygoal")!)).toEqual({ goal: "Write tests", cleared: true });

    await user.click(screen.getByLabelText("Remove goal"));
    act(() => vi.advanceTimersByTime(600));
    expect(screen.getByLabelText("Main focus")).toHaveValue("");
    expect(localStorage.getItem("todaygoal")).toBeNull();
  });

  it("restores an unfinished goal from a previous session", () => {
    localStorage.setItem("todaygoal", JSON.stringify({ goal: "Carry over", cleared: false }));
    render(<MainFocus />);
    expect(screen.getByText("Carry over")).toBeInTheDocument();
  });
});
