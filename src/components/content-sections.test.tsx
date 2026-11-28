import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FaqSection, JoinBanner } from "./content-sections";

test("opens and closes an FAQ answer", async () => {
  const user = userEvent.setup();
  render(<FaqSection />);
  const question = screen.getByRole("button", { name: "What is Candy AI?" });

  expect(question).toHaveAttribute("aria-expanded", "false");
  await user.click(question);
  expect(question).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByText(/best AI girlfriend app, letting you create/i)).toBeVisible();

  await user.click(question);
  expect(question).toHaveAttribute("aria-expanded", "false");
});

test("opens registration from the join banner", async () => {
  const user = userEvent.setup();
  const handler = vi.fn();
  window.addEventListener("candy:signup", handler);
  render(<JoinBanner />);

  await user.click(screen.getByRole("button", { name: "Create my AI" }));

  expect(handler).toHaveBeenCalledOnce();
  window.removeEventListener("candy:signup", handler);
});

