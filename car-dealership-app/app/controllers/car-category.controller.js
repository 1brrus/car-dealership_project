const { QueryTypes } = require("sequelize");
const db = require("../models");
const CarCategory = db.carCategory;
const Op = db.Sequelize.Op;

//Создать категорию авто
exports.create = (req, res) => {
    if (!req.body.name) {
        res.status(400).send({ message: "Name cannot be empty!" });
        return;
    }

    const carCategory = {
        name: req.body.name,
        description: req.body.description,
        baseCategoryId: req.body.baseCategoryId ?? null,
    };

    CarCategory.create(carCategory)
        .then((data) => res.send(data))
        .catch((err) =>
            res.status(500).send({
                message:
                    err.message ||
                    "Some error occured while creating the CarCategory.",
            }),
        );
};

exports.findAll = (req, res) => {
    const name = req.query.name;
    const condition = name ? { name: { [Op.iLike]: `%${name}%` } } : null;

    CarCategory.findAll({ where: condition })
        .then((data) => res.send(data))
        .catch((err) =>
            res.status(500).send({
                message:
                    err.message ||
                    "Some error occured while retrieving car categories",
            }),
        );
};

exports.findOne = (req, res) => {
    const id = req.params.id;

    CarCategory.findByPk(id)
        .then((data) => {
            if (data) res.send(data);
            else
                res.status(404).send({
                    message: `Cannot find CarCategory with id=${id}.`,
                });
        })
        .catch(() =>
            res.status(500).send({
                message: `Error retrieving CarCategory with id=${id}`,
            }),
        );
};

exports.update = (req, res) => {
    const id = req.params.id;

    CarCategory.update(req.body, { where: { id } })
        .then((num) => {
            if (num == 1)
                res.send({ message: "Car Category was updated successfully." });
            else
                res.send({
                    message: `Cannot update CarCategory with id=${id}.`,
                });
        })
        .catch(() =>
            res
                .status(500)
                .send({ message: `Error updating CarCategory with id=${id}` }),
        );
};

exports.delete = (req, res) => {
    const id = req.params.id;
    CarCategory.destroy({ where: { id } })
        .then((num) => {
            if (num == 1)
                res.send({ message: "CarCategory was deleted successfully!" });
            else
                res.send({
                    message: `Cannot delete CarCategory with id=${id}.`,
                });
        })
        .catch(() =>
            res.status(500).send({
                message: `Could not delete CarCategory with id=${id}`,
            }),
        );
};

exports.deleteAll = (req, res) => {
    CarCategory.destroy({ where: {}, truncate: false })
        .then((nums) =>
            res.send({
                message: `${nums} CarCategory were deleted successfully!`,
            }),
        )
        .catch((err) =>
            res.status(500).send({
                message:
                    err.message ||
                    "Some error occurred while removing all CarCategory.",
            }),
        );
};

exports.getSubcategories = (req, res) => {
    const id = Number(req.params.id);

    db.sequelize
        .query(
            `SELECT *
       FROM carcategories
       WHERE base_category_id = :id
       ORDER BY id`,
            {
                model: CarCategory,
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
                    "Some error occurred while getting subcategories.",
            }),
        );
};
