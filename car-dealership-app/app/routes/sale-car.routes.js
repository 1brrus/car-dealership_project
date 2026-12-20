// app/routes/sale-car.routes.js
module.exports = (app) => {
  const saleCars = require("../controllers/sale-car.controller.js");
  const router = require("express").Router();

  router.post("/", saleCars.create);
  router.get("/", saleCars.findAll);
  router.get("/:id", saleCars.findOne);
  router.put("/:id", saleCars.update);
  router.delete("/:id", saleCars.delete);
  router.delete("/", saleCars.deleteAll);

  app.use("/api/salecars", router);
  console.log("router for /api/salecars initialized");
};
