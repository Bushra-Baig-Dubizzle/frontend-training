import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { expect, test, vi } from "vitest";
import api from "../utilities/apiClient";
import EditCarForm from "./EditCarForm";

// Replace the real API with fake functions, so no network is used
vi.mock("../utilities/apiClient", () => ({
  default: { get: vi.fn(), put: vi.fn() },
}));

test("shows the Rails 422 error", async () => {
  // 1. Set up: loading the car works, but saving it fails with a 422
  const car = { name: "Honda Civic", make: "Honda", type: "Sedan", price: 5000 };
  api.get.mockResolvedValue({ data: car });
  api.put.mockRejectedValue({
    response: { status: 422, data: { error: "Name is already taken" } },
  });
  window.alert = vi.fn();

  render(
    <MemoryRouter>
      <EditCarForm />
    </MemoryRouter>,
  );

  // 2. Act: wait for the form to load, then submit it
  const button = await screen.findByRole("button", { name: "Update Car" });
  await userEvent.click(button);

  // 3. Check: the user sees the server's error
  await vi.waitFor(() =>
    expect(window.alert).toHaveBeenCalledWith("Error! Name is already taken"),
  );
});
