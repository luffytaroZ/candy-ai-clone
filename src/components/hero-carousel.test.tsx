import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HeroCarousel } from "./hero-carousel";

test("selects a hero slide with its dot", async () => {
  const user = userEvent.setup();
  render(<HeroCarousel />);

  await user.click(screen.getByRole("button", { name: "Go to banner 4 of 6" }));

  expect(screen.getByRole("heading", { name: "Make your own movie" })).toBeInTheDocument();
});

test("moves to the next hero slide", async () => {
  const user = userEvent.setup();
  render(<HeroCarousel />);

  await user.click(screen.getByRole("button", { name: "Next banner" }));

  expect(screen.getByRole("heading", { name: "Play with her!" })).toBeInTheDocument();
});

test("opens registration from the hero call to action", async () => {
  const user = userEvent.setup();
  const handler = vi.fn();
  window.addEventListener("candy:signup", handler);
  render(<HeroCarousel />);

  await user.click(screen.getByRole("button", { name: "Join Now" }));

  expect(handler).toHaveBeenCalledOnce();
  window.removeEventListener("candy:signup", handler);
});

