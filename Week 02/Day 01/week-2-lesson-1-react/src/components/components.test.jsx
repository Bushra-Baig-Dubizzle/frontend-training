import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { expect, test, vi } from "vitest";
import CarCard from "./CarCard";
import CarFilter from "./CarFilter";
import CarRow from "./CarRow";

const car = { id: 1, name: "Honda Civic", make: "Honda", price: 5000 };

// (1) Just displaying
test("CarRow shows the car name", () => {
  render(<CarRow car={car} />);
  expect(screen.getByText("Honda Civic")).toBeTruthy();
});

// (2) User Interaction by doing my Favv

test("CarCard button changes when clicked", async () => {
  const user = userEvent.setup();

  render(
    <MemoryRouter>
      <CarCard car={car} />
    </MemoryRouter>
  );

  const button = screen.getByRole("button", {
    name: "Favourite Me",
  });

  // Check initial text
  expect(button.textContent).toBe("Favourite Me");

  // Cevent clixks
  await user.click(button);

  // Check updataed text
  const updatedButton = screen.getByRole("button", {
    name: "Remove me - Favourite",
  });

  expect(updatedButton.textContent).toBe("Remove me - Favourite");

  expect(updatedButton.classList.contains("active")).toBe(true);
});


// (3) Testing out the filter
test("CarFilter sends back the selected make", async () => {
  // vi.fn() is a fake function that remembers how it was called
  const setSelectedMake = vi.fn();
  render(<CarFilter selectedMake="" setSelectedMake={setSelectedMake} />);

  const dropdown = screen.getByLabelText("Filter by Make:");
  await userEvent.selectOptions(dropdown, "Toyota");

  expect(setSelectedMake).toHaveBeenCalledWith("Toyota");
});
