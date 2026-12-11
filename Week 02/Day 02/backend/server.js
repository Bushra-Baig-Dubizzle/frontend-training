const express = require("express");
const cors = require("cors");

const app = express();

const sequelize = require("./database");
const Car = require("./models/car");

app.use(cors());
app.use(express.json());

app.get("/api/cars", async (req, res) => {
  try {
    const cars = await Car.findAll();
    console.log("cars", cars)
    res.json(cars);
  } catch (error) {
    console.error("Error fetching cars:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
