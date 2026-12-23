// app/routes/pricelist-car.routes.js
module.exports = (app) => {
  const pricelistCars = require("../controllers/pricelist-car.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     PricelistCar:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         pricelist_id:
   *           type: integer
   *           example: 1
   *         car_id:
   *           type: integer
   *           example: 1
   *         price:
   *           type: number
   *           example: 3500000
   */

  /**
   * @swagger
   * /api/pricelistcars:
   *   post:
   *     summary: Add a car to a pricelist
   *     tags: [PricelistCars]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/PricelistCar'
   *     responses:
   *       201:
   *         description: Pricelist item created
   */
  router.post("/", pricelistCars.create);

  /**
   * @swagger
   * /api/pricelistcars:
   *   get:
   *     summary: Retrieve a list of pricelist car items
   *     tags: [PricelistCars]
   *     responses:
   *       200:
   *         description: A list of pricelist car items
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/PricelistCar'
   */
  router.get("/", pricelistCars.findAll);

  /**
   * @swagger
   * /api/pricelistcars/{id}:
   *   get:
   *     summary: Retrieve a single pricelist car item by id
   *     tags: [PricelistCars]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *           format: int64
   *         description: PricelistCar ID
   *     responses:
   *       200:
   *         description: A single pricelist car item
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/PricelistCar'
   *       404:
   *         description: Pricelist item not found
   */
  router.get("/:id", pricelistCars.findOne);

  /**
   * @swagger
   * /api/pricelistcars/{id}:
   *   put:
   *     summary: Update a pricelist car item by id
   *     tags: [PricelistCars]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *           format: int64
   *         description: PricelistCar ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/PricelistCar'
   *     responses:
   *       200:
   *         description: Pricelist item updated
   *       404:
   *         description: Pricelist item not found
   */
  router.put("/:id", pricelistCars.update);

  /**
   * @swagger
   * /api/pricelistcars/{id}:
   *   delete:
   *     summary: Delete a pricelist car item by id
   *     tags: [PricelistCars]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *           format: int64
   *         description: PricelistCar ID
   *     responses:
   *       200:
   *         description: Pricelist item deleted
   *       404:
   *         description: Pricelist item not found
   */
  router.delete("/:id", pricelistCars.delete);

  /**
   * @swagger
   * /api/pricelistcars:
   *   delete:
   *     summary: Delete all pricelist car items
   *     tags: [PricelistCars]
   *     responses:
   *       200:
   *         description: All pricelist car items deleted
   */
  router.delete("/", pricelistCars.deleteAll);

  app.use("/api/pricelistcars", router);
  console.log("router for /api/pricelistcars initialized");
};
