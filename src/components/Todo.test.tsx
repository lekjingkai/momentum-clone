import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Todo from "./Todo";

describe("Todo", () => {
  it("adds, completes and removes todos, persisting each change", async () => {
    const user = userEvent.setup();
    render(<Todo />);

    await user.type(screen.getByPlaceholderText("New Todo"), "Buy milk{Enter}");
    expect(screen.getByText("Buy milk")).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("todo")!)).toEqual([{ text: "Buy milk" }]);

    await user.click(screen.getByRole("checkbox", { name: "Complete Buy milk" }));
    expect(screen.getByRole("checkbox", { name: "Complete Buy milk" })).toBeChecked();
    expect(JSON.parse(localStorage.getItem("todo")!)).toEqual([{ text: "Buy milk", isCompleted: true }]);

    await user.click(screen.getByRole("button", { name: "Delete Buy milk" }));
    expect(screen.queryByText("Buy milk")).not.toBeInTheDocument();
    expect(localStorage.getItem("todo")).toBe("[]");
  });

  it("loads todos saved by the old version of the app", () => {
    localStorage.setItem("todo", JSON.stringify([{ text: "Old todo", isCompleted: true }]));
    render(<Todo />);
    expect(screen.getByRole("checkbox", { name: "Complete Old todo" })).toBeChecked();
  });
});
