import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { test, expect, vi } from "vitest";
import api from "../utilities/apiClient";
import EditCarForm from "./EditCarForm";

vi.mock("../utilities/apiClient", () => ({
  default: {
    get: vi.fn(),
    put: vi.fn(),
  },
}));

test("shows error when Rails returns 422", async () => {
  api.get.mockResolvedValue({
    data: { name: "Honda Civic", make: "Honda", type: "Sedan", price: 5000 },
  });

  api.put.mockRejectedValue({
    response: { status: 422, data: { error: "Name is already taken" } },
  });

  window.alert = vi.fn();

  render(
    <MemoryRouter>
      <EditCarForm />
    </MemoryRouter>
  );

  await userEvent.click(
    await screen.findByRole("button", { name: "Update Car" })
  );

  await waitFor(() => {
    expect(window.alert).toHaveBeenCalledWith(
      "Error! Name is already taken"
    );
  });
});