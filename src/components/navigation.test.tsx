import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Navigation } from "./navigation";

test("opens and closes the mobile menu", async () => {
  const user = userEvent.setup();
  render(<Navigation />);

  await user.click(screen.getByRole("button", { name: "Open menu" }));
  expect(screen.getByRole("dialog", { name: "Mobile navigation" })).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Close menu" }));
  expect(screen.queryByRole("dialog", { name: "Mobile navigation" })).not.toBeInTheDocument();
});
