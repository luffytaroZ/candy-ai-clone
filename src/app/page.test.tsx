import { render, screen } from "@testing-library/react";
import Home from "./page";

test("shows the featured character heading", () => {
  render(<Home />);
  expect(screen.getByRole("heading", { name: /explore featured characters/i })).toBeInTheDocument();
});

