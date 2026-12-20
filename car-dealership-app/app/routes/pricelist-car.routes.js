// app/routes/pricelist-car.routes.js
module.exports = (app) => {
  const pricelistCars = require("../controllers/pricelist-car.controller.js");
  const router = require("express").Router();

  router.post("/", pricelistCars.create);
  router.get("/", pricelistCars.findAll);
  router.get("/:id", pricelistCars.findOne);
  router.put("/:id", pricelistCars.update);
  router.delete("/:id", pricelistCars.delete);
  router.delete("/", pricelistCars.deleteAll);

  app.use("/api/pricelistcars", router);
  console.log("router for /api/pricelistcars initialized");
};
