module.exports = (app) => {
    const carCategories = require("../controllers/car-category.controller.js");
    const router = require("express").Router();

    router.post("/", carCategories.create);
    router.get("/", carCategories.findAll);
    router.get("/:id", carCategories.findOne);
    router.put("/:id", carCategories.update);
    router.delete("/:id", carCategories.delete);
    router.delete("/", carCategories.deleteAll);

    app.use("/api/carcategories", router);
    console.log("router for /api/carcategories initialized");
};
