// app/controllers/pricelist.controller.js
const db = require("../models");
const Pricelist = db.pricelist;
const Op = db.Sequelize.Op;

// Создать прайс-лист
exports.create = (req, res) => {
    if (!req.body.category || !req.body.date) {
        res.status(400).send({
            message: "category and date can not be empty!",
        });
        return;
    }

    const pricelist = {
        category: req.body.category,
        date: req.body.date,
    };

    Pricelist.create(pricelist)
        .then((data) => res.send(data))
        .catch((err) =>
            res.status(500).send({
                message:
                    err.message ||
                    "Some error occurred while creating the Pricelist.",
            }),
        );
};

// Получить все прайс-листы (опционально ?category=...)
exports.findAll = (req, res) => {
    const category = req.query.category;
    const condition = category
        ? { category: { [Op.iLike]: `%${category}%` } }
        : null;

    Pricelist.findAll({ where: condition })
        .then((data) => res.send(data))
        .catch((err) =>
            res.status(500).send({
                message:
                    err.message ||
                    "Some error occurred while retrieving pricelists.",
            }),
        );
};

// Получить прайс-лист по id
exports.findOne = (req, res) => {
    const id = req.params.id;

    Pricelist.findByPk(id)
        .then((data) => {
            if (data) res.send(data);
            else
                res.status(404).send({
                    message: `Cannot find Pricelist with id=${id}.`,
                });
        })
        .catch(() =>
            res
                .status(500)
                .send({ message: `Error retrieving Pricelist with id=${id}` }),
        );
};

// Обновить прайс-лист по id
exports.update = (req, res) => {
    const id = req.params.id;

    Pricelist.update(req.body, { where: { id } })
        .then((num) => {
            if (num == 1)
                res.send({ message: "Pricelist was updated successfully." });
            else
                res.send({ message: `Cannot update Pricelist with id=${id}.` });
        })
        .catch(() =>
            res
                .status(500)
                .send({ message: `Error updating Pricelist with id=${id}` }),
        );
};

// Удалить прайс-лист по id
exports.delete = (req, res) => {
    const id = req.params.id;

    Pricelist.destroy({ where: { id } })
        .then((num) => {
            if (num == 1)
                res.send({ message: "Pricelist was deleted successfully!" });
            else
                res.send({ message: `Cannot delete Pricelist with id=${id}.` });
        })
        .catch(() =>
            res
                .status(500)
                .send({ message: `Could not delete Pricelist with id=${id}` }),
        );
};

// Удалить все прайс-листы
exports.deleteAll = (req, res) => {
    Pricelist.destroy({ where: {}, truncate: false })
        .then((nums) =>
            res.send({
                message: `${nums} Pricelist were deleted successfully!`,
            }),
        )
        .catch((err) =>
            res.status(500).send({
                message:
                    err.message ||
                    "Some error occurred while removing all Pricelist.",
            }),
        );
};

exports.getPricelistCars = (req, res) => {
    const id = Number(req.params.id);

    db.sequelize
        .query(
            `SELECT c.*
       FROM cars c
       INNER JOIN pricelistcars plc ON c.id = plc.car_id
       WHERE plc.pricelist_id = :id
       ORDER BY c.id`,
            {
                model: Car,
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
                    "Some error occurred while getting cars for pricelist.",
            }),
        );
};

exports.getItemsAbovePrice = (req, res) => {
    const id = Number(req.params.id);
    const minPrice = Number(req.query.minPrice ?? 0);

    db.sequelize
        .query(
            `SELECT *
       FROM pricelistcars
       WHERE pricelist_id = :id AND price >= :minPrice
       ORDER BY price DESC`,
            {
                model: PricelistCar,
                mapToModel: true,
                replacements: { id, minPrice },
                type: QueryTypes.SELECT,
            },
        )
        .then((rows) => res.send(rows))
        .catch((err) =>
            res.status(500).send({
                message:
                    err.message ||
                    "Some error occurred while getting pricelist items.",
            }),
        );
};
