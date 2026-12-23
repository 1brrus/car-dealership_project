module.exports = (app) => {
    const cars = require("../controllers/car.controller.js");
    const router = require("express").Router();

    /**
     * @swagger
     * components:
     *   schemas:
     *     Car:
     *       type: object
     *       properties:
     *         id:
     *           type: integer
     *           example: 1
     *         brand:
     *           type: string
     *           example: BMW
     *         vin:
     *           type: string
     *           example: WB184857BF3747
     *         description:
     *           type: string
     *           example: Family sedan with v10 under hood
     *         articul:
     *           type: string
     *           example: M5-E60
     *         car_category_id:
     *           type: integer
     *           example: 1
     */

    // Статические кастомные маршруты — строго до "/:id"
    /**
     * @swagger
     * /api/cars/by-brand:
     *   get:
     *     summary: Find cars by brand
     *     tags: [Cars]
     *     parameters:
     *       - in: query
     *         name: brand
     *         required: false
     *         schema:
     *           type: string
     *         example: BMW
     *     responses:
     *       200:
     *         description: Matching cars
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/Car'
     */
    router.get("/by-brand", cars.findByBrand);

    // Кастомные маршруты с параметром ":id" — строго до "/:id"
    /**
     * @swagger
     * /api/cars/{id}/categoryname:
     *   get:
     *     summary: Get car category name by car id
     *     tags: [Cars]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *     responses:
     *       200:
     *         description: Category name
     *       404:
     *         description: Car not found
     */
    router.get("/:id/categoryname", cars.getCarCategoryName);

    /**
     * @swagger
     * /api/cars/{id}/category:
     *   get:
     *     summary: Get full car category by car id
     *     tags: [Cars]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *     responses:
     *       200:
     *         description: Category object
     *       404:
     *         description: Category not found
     */
    router.get("/:id/category", cars.getCarCategory);

    /**
     * @swagger
     * /api/cars/{id}/sales:
     *   get:
     *     summary: Get sales containing this car
     *     tags: [Cars]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *     responses:
     *       200:
     *         description: List of sales
     */
    router.get("/:id/sales", cars.getCarSales);

    // Базовый CRUD
    /**
     * @swagger
     * /api/cars:
     *   post:
     *     summary: Create a new car
     *     tags: [Cars]
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/Car'
     *     responses:
     *       201:
     *         description: Car created
     */
    router.post("/", cars.create);

    /**
     * @swagger
     * /api/cars:
     *   get:
     *     summary: Retrieve a list of cars
     *     tags: [Cars]
     *     responses:
     *       200:
     *         description: A list of cars
     *         content:
     *           application/json:
     *             schema:
     *               type: array
     *               items:
     *                 $ref: '#/components/schemas/Car'
     */
    router.get("/", cars.findAll);

    /**
     * @swagger
     * /api/cars/{id}:
     *   get:
     *     summary: Retrieve a single car by id
     *     tags: [Cars]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *     responses:
     *       200:
     *         description: A single car
     *         content:
     *           application/json:
     *             schema:
     *               $ref: '#/components/schemas/Car'
     */
    router.get("/:id", cars.findOne);

    /**
     * @swagger
     * /api/cars/{id}:
     *   put:
     *     summary: Update a car by id
     *     tags: [Cars]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/Car'
     *     responses:
     *       200:
     *         description: Car updated
     */
    router.put("/:id", cars.update);

    /**
     * @swagger
     * /api/cars/{id}:
     *   delete:
     *     summary: Delete a car by id
     *     tags: [Cars]
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: integer
     *           format: int64
     *     responses:
     *       200:
     *         description: Car deleted
     */
    router.delete("/:id", cars.delete);

    /**
     * @swagger
     * /api/cars:
     *   delete:
     *     summary: Delete all cars
     *     tags: [Cars]
     *     responses:
     *       200:
     *         description: All cars deleted
     */
    router.delete("/", cars.deleteAll);

    /**
     * @swagger
     * /api/cars/paged:
     *   get:
     *     summary: Retrieve a paged list of cars
     *     tags: [Cars]
     *     parameters:
     *       - in: query
     *         name: page
     *         required: false
     *         schema:
     *           type: integer
     *           format: int64
     *         description: page number
     *       - in: query
     *         name: size
     *         required: false
     *         schema:
     *           type: integer
     *           format: int64
     *         description: page size
     *     responses:
     *       200:
     *         description: A paged list of cars
     */
    router.get("/paged", cars.findAllPaged);

    app.use("/api/cars", router);
};
