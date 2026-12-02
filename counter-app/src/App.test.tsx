import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

describe("App counter", () => {
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }));

  describe("starting state", () => {
    test("shows Count: 0 and all three buttons", () => {
      render(<App />);
      expect(screen.getByText("Count: 0")).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Increment" })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Decrement" })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Reset" })).toBeInTheDocument();
    });
  });

  describe("statement coverage", () => {
    test("Increment changes the count from 0 to 1", () => {
      render(<App />);
      click("Increment");
      expect(screen.getByText("Count: 1")).toBeInTheDocument();
    });

    test("Decrement changes the count from 0 to -1", () => {
      render(<App />);
      click("Decrement");
      expect(screen.getByText("Count: -1")).toBeInTheDocument();
    });

    test("Reset changes a non-zero count back to 0", () => {
      render(<App />);
      click("Increment");
      click("Increment");
      expect(screen.getByText("Count: 2")).toBeInTheDocument();
      click("Reset");
      expect(screen.getByText("Count: 0")).toBeInTheDocument();
    });
  });

  describe("sequences", () => {
    test("handles multiple actions and keeps working after Reset", () => {
      render(<App />);
      click("Increment");
      click("Increment");
      click("Increment");
      expect(screen.getByText("Count: 3")).toBeInTheDocument();
      click("Decrement");
      expect(screen.getByText("Count: 2")).toBeInTheDocument();
      click("Reset");
      expect(screen.getByText("Count: 0")).toBeInTheDocument();
      click("Decrement");
      click("Decrement");
      expect(screen.getByText("Count: -2")).toBeInTheDocument();
      click("Increment");
      expect(screen.getByText("Count: -1")).toBeInTheDocument();
    });
  });
});
