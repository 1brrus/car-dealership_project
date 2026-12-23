module.exports = (app) => {
    const categories = require("../controllers/car-category.controller.js");
    const router = require("express").Router();

    router.get("/:id/subcategories", categories.getSubcategories);

    router.post("/", categories.create);
    router.get("/", categories.findAll);
    router.get("/:id", categories.findOne);
    router.put("/:id", categories.update);
    router.delete("/:id", categories.delete);
    router.delete("/", categories.deleteAll);

    app.use("/api/carcategories", router);
};
