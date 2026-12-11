const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Cars dummy data
const cars = [
  {
    id: 1,
    name: "Honda Civic",
    make: "Honda",
    price: 5000000
  },
  {
    id: 2,
    name: "Toyota Corolla",
    make: "Toyota",
    price: 4500000
  }
];

app.get("/api/cars", (req, res) => {
  res.json(cars);
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});