const { QueryTypes } = require("sequelize");
const db = require("../models");

const CarCategory = db.carCategory;
const Sale = db.sale;
const Car = db.car;

const Op = db.Sequelize.Op;

// Создать автомобиль
exports.create = (req, res) => {
    if (!req.body.brand) {
        res.status(400).send({ message: "Name can not be empty!" });
        return;
    }

    const car = {
        brand: req.body.brand,
        vin: req.body.vin ?? null,
        description: req.body.description ?? null,
        articul: req.body.articul ?? null,
        carCategoryId: req.body.carCategoryId ?? null,
    };

    Car.create(car)
        .then((data) => res.send(data))
        .catch((err) =>
            res.status(500).send({
                message:
                    err.message ||
                    "Some error occurred while creating the Car.",
            }),
        );
};

// Получить все автомобили (опционально ?name=...)
exports.findAll = (req, res) => {
    const brand = req.query.brand;
    const condition = brand ? { brand: { [Op.iLike]: `%${brand}%` } } : null;

    Car.findAll({ where: condition })
        .then((data) => res.send(data))
        .catch((err) =>
            res.status(500).send({
                message:
                    err.message || "Some error occurred while retrieving cars.",
            }),
        );
};

// Получить автомобиль по id
exports.findOne = (req, res) => {
    const id = req.params.id;

    Car.findByPk(id)
        .then((data) => {
            if (data) res.send(data);
            else
                res.status(404).send({
                    message: `Cannot find Car with id=${id}.`,
                });
        })
        .catch(() =>
            res
                .status(500)
                .send({ message: `Error retrieving Car with id=${id}` }),
        );
};

// Обновить автомобиль по id
exports.update = (req, res) => {
    const id = req.params.id;

    Car.update(req.body, { where: { id } })
        .then((num) => {
            if (num == 1)
                res.send({ message: "Car was updated successfully." });
            else res.send({ message: `Cannot update Car with id=${id}.` });
        })
        .catch(() =>
            res
                .status(500)
                .send({ message: `Error updating Car with id=${id}` }),
        );
};

// Удалить автомобиль по id
exports.delete = (req, res) => {
    const id = req.params.id;

    Car.destroy({ where: { id } })
        .then((num) => {
            if (num == 1)
                res.send({ message: "Car was deleted successfully!" });
            else res.send({ message: `Cannot delete Car with id=${id}.` });
        })
        .catch(() =>
            res
                .status(500)
                .send({ message: `Could not delete Car with id=${id}` }),
        );
};

// Удалить все автомобили
exports.deleteAll = (req, res) => {
    Car.destroy({ where: {}, truncate: false })
        .then((nums) =>
            res.send({ message: `${nums} Car were deleted successfully!` }),
        )
        .catch((err) =>
            res.status(500).send({
                message:
                    err.message ||
                    "Some error occurred while removing all Car.",
            }),
        );
};

// Get car category name for current car
exports.getCarCategoryName = (req, res) => {
    const id = Number(req.params.id);

    db.sequelize
        .query(
            `SELECT cc.name
       FROM carcategories cc
       LEFT JOIN cars c ON cc.id = c.car_category_id
       WHERE c.id = :id`,
            {
                replacements: { id },
                type: QueryTypes.SELECT,
            },
        )
        .then((result) => {
            if (!result.length) {
                return res
                    .status(404)
                    .send({ message: `Car with id=${id} not found.` });
            }
            res.send({ name: result[0].name ?? "NO_NAME_ERROR" });
        })
        .catch((err) => {
            res.status(500).send({
                message:
                    err.message ||
                    "Some error occurred while getting carcategory name.",
            });
        });
};

exports.getCarCategory = (req, res) => {
    const id = Number(req.params.id);

    db.sequelize
        .query(
            `SELECT cc.*
       FROM carcategories cc
       LEFT JOIN cars c ON cc.id = c.car_category_id
       WHERE c.id = :id`,
            {
                model: CarCategory,
                mapToModel: true,
                replacements: { id },
                type: QueryTypes.SELECT,
            },
        )
        .then((result) => {
            if (!result.length) {
                return res
                    .status(404)
                    .send({ message: `Category for car id=${id} not found.` });
            }
            res.send(result[0]);
        })
        .catch((err) => {
            res.status(500).send({
                message:
                    err.message ||
                    "Some error occurred while getting carcategory.",
            });
        });
};

exports.findByBrand = (req, res) => {
    const brand = req.query.brand || "";

    db.sequelize
        .query(
            `SELECT *
       FROM cars
       WHERE brand ILIKE :brand
       ORDER BY id`,
            {
                model: Car,
                mapToModel: true,
                replacements: { brand: `%${brand}%` },
                type: QueryTypes.SELECT,
            },
        )
        .then((rows) => res.send(rows))
        .catch((err) =>
            res.status(500).send({
                message:
                    err.message ||
                    "Some error occurred while searching cars by brand.",
            }),
        );
};

exports.getCarSales = (req, res) => {
    const id = Number(req.params.id);

    db.sequelize
        .query(
            `SELECT DISTINCT s.*
       FROM sales s
       INNER JOIN salecars sc ON s.id = sc.sale_id
       WHERE sc.car_id = :id
       ORDER BY s.sale_date DESC`,
            {
                model: Sale,
                mapToModel: true,
                replacements: { id },
                type: QueryTypes.SELECT,
            },
        )
        .then((rows) => res.send(rows))
        .catch((err) =>
            res.status(500).send({
                message:
                    err.message ||
                    "Some error occurred while getting sales for car.",
            }),
        );
};

exports.findAllPaged = (req, res) => {
  const page = parseInt(req.query.page, 10) || 1;
  const size = parseInt(req.query.size, 10) || 10;
  const offset = (page - 1) * size;

  Car.findAndCountAll({
    limit: size,
    offset,
    order: [["id", "ASC"]],
  })
    .then(({ count, rows }) => {
      res.json({
        totalItems: count,
        totalPages: Math.ceil(count / size),
        currentPage: page,
        items: rows,
      });
    })
    .catch((err) => {
      res.status(500).json({ message: err.message || "Error fetching items." });
    });
};
