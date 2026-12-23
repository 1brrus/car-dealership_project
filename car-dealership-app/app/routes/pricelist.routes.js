module.exports = (app) => {
    const pricelists = require("../controllers/pricelist.controller.js");
    const router = require("express").Router();

    /**
     * @swagger
     * components:
     *   schemas:
     *     Pricelist:
     *       type: object
     *       properties:
     *         id:
     *           type: integer
     *           example: 1
     *         name:
     *           type: string
     *           example: Winter 2026 Price List
     */

    /**
     * @swagger
     * /api/pricelists/{id}/cars:
     *   get:
     *     summary: Get cars in a pricelist
     *     tags: [Pricelists]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *         description: Pricelist ID
     *     responses:
     *       200:
     *         description: List of cars in pricelist
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/Car'
     *       404:
     *         description: Pricelist not found
     */
    router.get("/:id/cars", pricelists.getPricelistCars);

    /**
     * @swagger
     * /api/pricelists/{id}/items:
     *   get:
     *     summary: Get pricelist items above minimum price
     *     tags: [Pricelists]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *         description: Pricelist ID
     *       - in: query
     *         name: minPrice
     *         required: false
     *         schema:
     *           type: number
     *         description: Minimum price threshold
     *         example: 1000000
     *     responses:
     *       200:
     *         description: Filtered pricelist items
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/PricelistCar'
     *       404:
     *         description: Pricelist not found
     */
    router.get("/:id/items", pricelists.getItemsAbovePrice);

    /**
     * @swagger
     * /api/pricelists:
     *   post:
     *     summary: Create a new pricelist
     *     tags: [Pricelists]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/Pricelist'
     *     responses:
     *       201:
     *         description: Pricelist created
     */
    router.post("/", pricelists.create);

    /**
     * @swagger
     * /api/pricelists:
     *   get:
     *     summary: Retrieve a list of pricelists
     *     tags: [Pricelists]
     *     responses:
     *       200:
     *         description: A list of pricelists
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/Pricelist'
     */
    router.get("/", pricelists.findAll);

    /**
     * @swagger
     * /api/pricelists/{id}:
     *   get:
     *     summary: Retrieve a single pricelist by id
     *     tags: [Pricelists]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *         description: Pricelist ID
     *     responses:
     *       200:
     *         description: A single pricelist
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Pricelist'
     *       404:
     *         description: Pricelist not found
     */
    router.get("/:id", pricelists.findOne);

    /**
     * @swagger
     * /api/pricelists/{id}:
     *   put:
     *     summary: Update a pricelist by id
     *     tags: [Pricelists]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *         description: Pricelist ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/Pricelist'
     *     responses:
     *       200:
     *         description: Pricelist updated
     *       404:
     *         description: Pricelist not found
     */
    router.put("/:id", pricelists.update);

    /**
     * @swagger
     * /api/pricelists/{id}:
     *   delete:
     *     summary: Delete a pricelist by id
     *     tags: [Pricelists]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *         description: Pricelist ID
     *     responses:
     *       200:
     *         description: Pricelist deleted
     *       404:
     *         description: Pricelist not found
     */
    router.delete("/:id", pricelists.delete);

    /**
     * @swagger
     * /api/pricelists:
     *   delete:
     *     summary: Delete all pricelists
     *     tags: [Pricelists]
     *     responses:
     *       200:
     *         description: All pricelists deleted
     */
    router.delete("/", pricelists.deleteAll);

    app.use("/api/pricelists", router);
};
