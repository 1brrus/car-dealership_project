module.exports = (app) => {
    const categories = require("../controllers/car-category.controller.js");
    const router = require("express").Router();

    /**
     * @swagger
     * components:
     *   schemas:
     *     CarCategory:
     *       type: object
     *       properties:
     *         id:
     *           type: integer
     *           example: 1
     *         name:
     *           type: string
     *           example: SUV
     *         base_category_id:
     *           type: integer
     *           nullable: true
     *           example: null
     */

    /**
     * @swagger
     * /api/carcategories/{id}/subcategories:
     *   get:
     *     summary: Get subcategories of a category
     *     tags: [CarCategories]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *         description: Category ID
     *     responses:
     *       200:
     *         description: List of subcategories
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/CarCategory'
     *       404:
     *         description: Category not found
     */
    router.get("/:id/subcategories", categories.getSubcategories);

    /**
     * @swagger
     * /api/carcategories:
     *   post:
     *     summary: Create a new car category
     *     tags: [CarCategories]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/CarCategory'
     *     responses:
     *       201:
     *         description: Category created
     */
    router.post("/", categories.create);

    /**
     * @swagger
     * /api/carcategories:
     *   get:
     *     summary: Retrieve a list of car categories
     *     tags: [CarCategories]
     *     responses:
     *       200:
     *         description: A list of car categories
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/CarCategory'
     */
    router.get("/", categories.findAll);

    /**
     * @swagger
     * /api/carcategories/{id}:
     *   get:
     *     summary: Retrieve a single car category by id
     *     tags: [CarCategories]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *         description: Category ID
     *     responses:
     *       200:
     *         description: A single car category
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/CarCategory'
     *       404:
     *         description: Category not found
     */
    router.get("/:id", categories.findOne);

    /**
     * @swagger
     * /api/carcategories/{id}:
     *   put:
     *     summary: Update a car category by id
     *     tags: [CarCategories]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *         description: Category ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/CarCategory'
     *     responses:
     *       200:
     *         description: Category updated
     *       404:
     *         description: Category not found
     */
    router.put("/:id", categories.update);

    /**
     * @swagger
     * /api/carcategories/{id}:
     *   delete:
     *     summary: Delete a car category by id
     *     tags: [CarCategories]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *         description: Category ID
     *     responses:
     *       200:
     *         description: Category deleted
     *       404:
     *         description: Category not found
     */
    router.delete("/:id", categories.delete);

    /**
     * @swagger
     * /api/carcategories:
     *   delete:
     *     summary: Delete all car categories
     *     tags: [CarCategories]
     *     responses:
     *       200:
     *         description: All car categories deleted
     */
    router.delete("/", categories.deleteAll);

    app.use("/api/carcategories", router);
};
