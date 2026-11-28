import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FaqSection } from "./content-sections";

test("opens and closes an FAQ answer", async () => {
  const user = userEvent.setup();
  render(<FaqSection />);
  const question = screen.getByRole("button", { name: "What is Candy AI?" });

  expect(question).toHaveAttribute("aria-expanded", "false");
  await user.click(question);
  expect(question).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByText(/AI companion app that lets you create/i)).toBeVisible();

  await user.click(question);
  expect(question).toHaveAttribute("aria-expanded", "false");
});

