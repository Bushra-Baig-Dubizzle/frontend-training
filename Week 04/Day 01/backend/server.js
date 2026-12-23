const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

// Hard-coded so the project needs no database
const cars = [
  { id: 1, name: "Honda Civic", make: "Honda", price: 1200000 },
  { id: 2, name: "Toyota Corolla", make: "Toyota", price: 2200000 },
];

app.get("/api/cars", (req, res) => {
  res.json({ cars });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
