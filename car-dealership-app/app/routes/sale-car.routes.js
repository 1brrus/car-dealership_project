// app/routes/sale-car.routes.js
module.exports = (app) => {
  const saleCars = require("../controllers/sale-car.controller.js");
  const router = require("express").Router();

  /**
   * @swagger
   * components:
   *   schemas:
   *     SaleCar:
   *       type: object
   *       properties:
   *         id:
   *           type: integer
   *           example: 1
   *         sale_id:
   *           type: integer
   *           example: 1
   *         car_id:
   *           type: integer
   *           example: 1
   *         quantity:
   *           type: integer
   *           example: 1
   *         price:
   *           type: number
   *           example: 3500000
   */

  /**
   * @swagger
   * /api/salecars:
   *   post:
   *     summary: Add a car item to a sale
   *     tags: [SaleCars]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/SaleCar'
   *     responses:
   *       201:
   *         description: Sale item created
   */
  router.post("/", saleCars.create);

  /**
   * @swagger
   * /api/salecars:
   *   get:
   *     summary: Retrieve a list of sale car items
   *     tags: [SaleCars]
   *     responses:
   *       200:
   *         description: A list of sale car items
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/SaleCar'
   */
  router.get("/", saleCars.findAll);

  /**
   * @swagger
   * /api/salecars/{id}:
   *   get:
   *     summary: Retrieve a single sale car item by id
   *     tags: [SaleCars]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *           format: int64
   *         description: SaleCar ID
   *     responses:
   *       200:
   *         description: A single sale car item
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/SaleCar'
   *       404:
   *         description: Sale item not found
   */
  router.get("/:id", saleCars.findOne);

  /**
   * @swagger
   * /api/salecars/{id}:
   *   put:
   *     summary: Update a sale car item by id
   *     tags: [SaleCars]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *           format: int64
   *         description: SaleCar ID
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/SaleCar'
   *     responses:
   *       200:
   *         description: Sale item updated
   *       404:
   *         description: Sale item not found
   */
  router.put("/:id", saleCars.update);

  /**
   * @swagger
   * /api/salecars/{id}:
   *   delete:
   *     summary: Delete a sale car item by id
   *     tags: [SaleCars]
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *           format: int64
   *         description: SaleCar ID
   *     responses:
   *       200:
   *         description: Sale item deleted
   *       404:
   *         description: Sale item not found
   */
  router.delete("/:id", saleCars.delete);

  /**
   * @swagger
   * /api/salecars:
   *   delete:
   *     summary: Delete all sale car items
   *     tags: [SaleCars]
   *     responses:
   *       200:
   *         description: All sale car items deleted
   */
  router.delete("/", saleCars.deleteAll);

  app.use("/api/salecars", router);
  console.log("router for /api/salecars initialized");
};
