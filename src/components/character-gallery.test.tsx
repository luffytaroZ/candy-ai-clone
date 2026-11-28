import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CharacterGallery } from "./character-gallery";

test("searches characters by name", async () => {
  const user = userEvent.setup();
  render(<CharacterGallery />);

  await user.type(screen.getByRole("searchbox", { name: "Search characters" }), "Hikari");

  expect(screen.getByRole("article", { name: /Hikari/ })).toBeInTheDocument();
  expect(screen.queryByRole("article", { name: /Lana Rhoades/ })).not.toBeInTheDocument();
});

test("selects a filter and updates the visible cards", async () => {
  const user = userEvent.setup();
  render(<CharacterGallery />);

  await user.click(screen.getByRole("button", { name: "Latina" }));

  expect(screen.getByRole("button", { name: "Latina" })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByRole("article", { name: /Sofia/ })).toBeInTheDocument();
  expect(screen.queryByRole("article", { name: /Hikari/ })).not.toBeInTheDocument();
});

test("shows a clear message for an empty search", async () => {
  const user = userEvent.setup();
  render(<CharacterGallery />);

  await user.type(screen.getByRole("searchbox", { name: "Search characters" }), "not a real character");

  expect(screen.getByText("No characters found")).toBeInTheDocument();
});

