
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./cars.sqlite",
  logging: false,
});

module.exports = sequelize;
