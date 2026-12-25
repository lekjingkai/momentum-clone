import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Links from "./Links";

describe("Links", () => {
  it("only saves links with an http(s) URL", async () => {
    const user = userEvent.setup();
    render(<Links />);
    const name = screen.getByPlaceholderText("Name");
    const url = screen.getByPlaceholderText("Link");

    await user.type(name, "Bad");
    await user.type(url, "example.com{Enter}");
    expect(screen.queryByText("Bad")).not.toBeInTheDocument();

    await user.clear(name);
    await user.clear(url);
    await user.type(name, "Example");
    await user.type(url, "https://example.com{Enter}");
    expect(screen.getByRole("link", { name: "Example" })).toHaveAttribute("href", "https://example.com");
    expect(JSON.parse(localStorage.getItem("links")!)).toEqual([{ name: "Example", link: "https://example.com" }]);
  });

  it("keeps typed text when the bubble is toggled", async () => {
    const user = userEvent.setup();
    render(<Links />);
    await user.type(screen.getByPlaceholderText("Name"), "Half typed");
    await user.click(screen.getByText("Links"));
    expect(screen.getByPlaceholderText("Name")).toHaveValue("Half typed");
  });
});
