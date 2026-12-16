const express = require("express");
const cors = require("cors");

const app = express();

const sequelize = require("./database");
const Car = require("./models/car");

app.use(cors());
app.use(express.json());

app.get("/api/cars", async (req, res) => {
  try {
     console.log("cars", cars)
    const page = Number(req.query.page) || 1;
    const perPage = Number(req.query.per_page) || 10;
    const { sort, make } = req.query;

    let order = [["id", "ASC"]];
    if (sort === "low") order = [["price", "ASC"]];
    if (sort === "high") order = [["price", "DESC"]];

    const { rows, count } = await Car.findAndCountAll({
      where: make ? { make } : {},
      order,
      limit: perPage,
      offset: (page - 1) * perPage,
    });

    res.json({ cars: rows, total: count });
  } catch (error) {
    console.error("Error fetching cars:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.get("/api/cars/:id", async (req, res) => {
  try {
    const car = await Car.findByPk(req.params.id);
    if (!car) return res.status(404).json({ error: "Car not found" });
    res.json(car);
  } catch (error) {
    console.error("Error fetching car:", error);
    res.status(500).json({ error: "Could not fetch car" });
  }
});

app.post("/api/cars", async (req, res) => {
  try {
    const car = await Car.create({
      name: req.body.name,
      make: req.body.make,
      price: req.body.price,
    });

    res.status(200).json(car);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Could not add car" });
  }
});

app.put("/api/cars/:id", async (req, res) => {
  console.log("HEREEE[>>");
  try {
    const car = await Car.findByPk(req.params.id);

    if (!car) return res.status(404).json({ error: "Car not found" });
    await car.update({
      name: req.body.name,
      make: req.body.make,
      price: req.body.price,
      type: req.body.type,
    });

    res.json(car);
  } catch (error) {
    res.status(500).json({ error: `Could not update car = ${error}` });
  }
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
