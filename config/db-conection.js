const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "Factura",
  "postgres",
  "123",
  {
    host: "localhost",
    dialect: "postgres",
    logging: false
  }
);

module.exports = sequelize;
