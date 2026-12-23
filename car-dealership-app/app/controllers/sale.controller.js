const db = require("../models");
const Sale = db.sale;

// Создать продажу
exports.create = (req, res) => {
    if (!req.body.saleDate || !req.body.pricelistId) {
        res.status(400).send({
            message: "saleDate and pricelistId can not be empty!",
        });
        return;
    }

    const sale = {
        saleDate: req.body.saleDate,
        invoiceDate: req.body.invoiceDate ?? null,
        pricelistId: req.body.pricelistId,
    };

    Sale.create(sale)
        .then((data) => res.send(data))
        .catch((err) =>
            res.status(500).send({
                message:
                    err.message ||
                    "Some error occurred while creating the Sale.",
            }),
        );
};

// Получить все продажи (опционально ?pricelistId=...)
exports.findAll = (req, res) => {
    const pricelistId = req.query.pricelistId;
    const condition = pricelistId ? { pricelistId } : null;

    Sale.findAll({ where: condition })
        .then((data) => res.send(data))
        .catch((err) =>
            res.status(500).send({
                message:
                    err.message ||
                    "Some error occurred while retrieving sales.",
            }),
        );
};

// Получить продажу по id
exports.findOne = (req, res) => {
    const id = req.params.id;

    Sale.findByPk(id)
        .then((data) => {
            if (data) res.send(data);
            else
                res.status(404).send({
                    message: `Cannot find Sale with id=${id}.`,
                });
        })
        .catch(() =>
            res
                .status(500)
                .send({ message: `Error retrieving Sale with id=${id}` }),
        );
};

// Обновить продажу по id
exports.update = (req, res) => {
    const id = req.params.id;

    Sale.update(req.body, { where: { id } })
        .then((num) => {
            if (num == 1)
                res.send({ message: "Sale was updated successfully." });
            else res.send({ message: `Cannot update Sale with id=${id}.` });
        })
        .catch(() =>
            res
                .status(500)
                .send({ message: `Error updating Sale with id=${id}` }),
        );
};

// Удалить продажу по id
exports.delete = (req, res) => {
    const id = req.params.id;

    Sale.destroy({ where: { id } })
        .then((num) => {
            if (num == 1)
                res.send({ message: "Sale was deleted successfully!" });
            else res.send({ message: `Cannot delete Sale with id=${id}.` });
        })
        .catch(() =>
            res
                .status(500)
                .send({ message: `Could not delete Sale with id=${id}` }),
        );
};

// Удалить все продажи
exports.deleteAll = (req, res) => {
    Sale.destroy({ where: {}, truncate: false })
        .then((nums) =>
            res.send({ message: `${nums} Sale were deleted successfully!` }),
        )
        .catch((err) =>
            res.status(500).send({
                message:
                    err.message ||
                    "Some error occurred while removing all Sale.",
            }),
        );
};

exports.getSaleItems = (req, res) => {
    const id = Number(req.params.id);

    db.sequelize
        .query(
            `SELECT *
       FROM salecars
       WHERE sale_id = :id
       ORDER BY id`,
            {
                model: SaleCar,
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
                    "Some error occurred while getting sale items.",
            }),
        );
};
