// app/controllers/pricelist-car.controller.js
const db = require("../models");
const PricelistCar = db.pricelistCar;

// Создать позицию прайс-листа
exports.create = (req, res) => {
  if (
    req.body.price === undefined ||
    !req.body.pricelistId ||
    !req.body.carId
  ) {
    res.status(400).send({
      message: "price, pricelistId and carId can not be empty!",
    });
    return;
  }

  const pricelistCar = {
    price: req.body.price,
    pricelistId: req.body.pricelistId,
    carId: req.body.carId,
  };

  PricelistCar.create(pricelistCar)
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while creating the PricelistCar.",
      })
    );
};

// Получить все позиции прайс-листов (опционально ?pricelistId=...&carId=...)
exports.findAll = (req, res) => {
  const condition = {};
  if (req.query.pricelistId) condition.pricelistId = req.query.pricelistId;
  if (req.query.carId) condition.carId = req.query.carId;

  const where = Object.keys(condition).length ? condition : null;

  PricelistCar.findAll({ where })
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving pricelist cars.",
      })
    );
};

// Получить позицию прайс-листа по id
exports.findOne = (req, res) => {
  const id = req.params.id;

  PricelistCar.findByPk(id)
    .then((data) => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find PricelistCar with id=${id}.` });
    })
    .catch(() =>
      res.status(500).send({ message: `Error retrieving PricelistCar with id=${id}` })
    );
};

// Обновить позицию прайс-листа по id
exports.update = (req, res) => {
  const id = req.params.id;

  PricelistCar.update(req.body, { where: { id } })
    .then((num) => {
      if (num == 1) res.send({ message: "PricelistCar was updated successfully." });
      else res.send({ message: `Cannot update PricelistCar with id=${id}.` });
    })
    .catch(() =>
      res.status(500).send({ message: `Error updating PricelistCar with id=${id}` })
    );
};

// Удалить позицию прайс-листа по id
exports.delete = (req, res) => {
  const id = req.params.id;

  PricelistCar.destroy({ where: { id } })
    .then((num) => {
      if (num == 1) res.send({ message: "PricelistCar was deleted successfully!" });
      else res.send({ message: `Cannot delete PricelistCar with id=${id}.` });
    })
    .catch(() =>
      res.status(500).send({ message: `Could not delete PricelistCar with id=${id}` })
    );
};

// Удалить все позиции прайс-листов
exports.deleteAll = (req, res) => {
  PricelistCar.destroy({ where: {}, truncate: false })
    .then((nums) =>
      res.send({ message: `${nums} PricelistCar were deleted successfully!` })
    )
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while removing all PricelistCar.",
      })
    );
};
