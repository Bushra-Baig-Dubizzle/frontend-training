Downlaoding/installign this certaintest case library

```
npm install -D vitest
```

<!-- =========================== -->

To run the test cases

```
npm test
```

<!-- =========================== -->

Rspec and Vitest both got same structure

Both use:

- describe: Groups related tests.
- it: Defines an individual test.
- expect: Checks the expected result.

<!-- =========================== -->

My Fe component looks like:

```
const CarCard = ({ car }) => {
  return (
    <div>
      <h2>{car.name}</h2>
      <p>PKR {car.price}</p>
    </div>
  );
};

export default CarCard;
```

Now my Test case will look something like:

```
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import CarCard from "./CarCard";

describe("CarCard", () => {
  it("displays car name and price", () => {
    render(
      <CarCard
        car={{ name: "Honda Civic", price: 5000000 }}
      />
    );

    expect(screen.getByText("Honda Civic")).toBeInTheDocument();
    expect(screen.getByText("PKR 5000000")).toBeInTheDocument();
  });
});
```

<!-- =========================== -->

Some common Vitest expects:

![alt text](image.png)

![alt text](image-1.png)

<!-- =========================== -->

The result of the test cases we ran.

![alt text](image-2.png)

<!-- =========================== -->

<!-- =========================== -->
