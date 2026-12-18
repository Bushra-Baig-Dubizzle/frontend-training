<!-- =========================== -->

So, in order to complete the assignment need to produce 5k records. Gonna bulk insert them into my .sqlite

<!-- =========================== -->

```
const Car = require("./models/car");
const sequelize = require("./database");

const cars = [];

for (let i = 1; i <= 5000; i++) {
  cars.push({
    name: `Car ${i}`,
    make: i % 2 === 0 ? "Honda" : "Toyota",
    type: i % 3 === 0 ? "SUV" : "Sedan",
    price: 1000000 + i * 1000,
  });
}
await Car.bulkCreate(cars);
```

<!-- =========================== -->

<!-- =========================== -->

<!-- =========================== -->
