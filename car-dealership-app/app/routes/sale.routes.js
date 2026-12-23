module.exports = (app) => {
    const sales = require("../controllers/sale.controller.js");
    const router = require("express").Router();

    /**
     * @swagger
     * components:
     *   schemas:
     *     Sale:
     *       type: object
     *       properties:
     *         id:
     *           type: integer
     *           example: 1
     *         sale_date:
     *           type: string
     *           format: date-time
     *           example: 2026-12-23T12:00:00Z
     */

    /**
     * @swagger
     * /api/sales/{id}/items:
     *   get:
     *     summary: Get items of a sale
     *     tags: [Sales]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *         description: Sale ID
     *     responses:
     *       200:
     *         description: List of sale items
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/SaleCar'
     *       404:
     *         description: Sale not found
     */
    router.get("/:id/items", sales.getSaleItems);

    /**
     * @swagger
     * /api/sales:
     *   post:
     *     summary: Create a new sale
     *     tags: [Sales]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/Sale'
     *     responses:
     *       201:
     *         description: Sale created
     */
    router.post("/", sales.create);

    /**
     * @swagger
     * /api/sales:
     *   get:
     *     summary: Retrieve a list of sales
     *     tags: [Sales]
     *     responses:
     *       200:
     *         description: A list of sales
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/Sale'
     */
    router.get("/", sales.findAll);

    /**
     * @swagger
     * /api/sales/{id}:
     *   get:
     *     summary: Retrieve a single sale by id
     *     tags: [Sales]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *         description: Sale ID
     *     responses:
     *       200:
     *         description: A single sale
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Sale'
     *       404:
     *         description: Sale not found
     */
    router.get("/:id", sales.findOne);

    /**
     * @swagger
     * /api/sales/{id}:
     *   put:
     *     summary: Update a sale by id
     *     tags: [Sales]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *         description: Sale ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/Sale'
     *     responses:
     *       200:
     *         description: Sale updated
     *       404:
     *         description: Sale not found
     */
    router.put("/:id", sales.update);

    /**
     * @swagger
     * /api/sales/{id}:
     *   delete:
     *     summary: Delete a sale by id
     *     tags: [Sales]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *         description: Sale ID
     *     responses:
     *       200:
     *         description: Sale deleted
     *       404:
     *         description: Sale not found
     */
    router.delete("/:id", sales.delete);

    /**
     * @swagger
     * /api/sales:
     *   delete:
     *     summary: Delete all sales
     *     tags: [Sales]
     *     responses:
     *       200:
     *         description: All sales deleted
     */
    router.delete("/", sales.deleteAll);

    app.use("/api/sales", router);
};
