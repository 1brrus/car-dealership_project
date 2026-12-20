// app/controllers/sale-car.controller.js
const db = require("../models");
const SaleCar = db.saleCar;

// Создать позицию продажи
exports.create = (req, res) => {
  if (
    req.body.amount === undefined ||
    !req.body.saleId ||
    !req.body.carId
  ) {
    res.status(400).send({
      message: "amount, saleId and carId can not be empty!",
    });
    return;
  }

  const saleCar = {
    amount: req.body.amount,
    saleId: req.body.saleId,
    carId: req.body.carId,
  };

  SaleCar.create(saleCar)
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while creating the SaleCar.",
      })
    );
};

// Получить все позиции продаж (опционально ?saleId=...&carId=...)
exports.findAll = (req, res) => {
  const condition = {};
  if (req.query.saleId) condition.saleId = req.query.saleId;
  if (req.query.carId) condition.carId = req.query.carId;

  const where = Object.keys(condition).length ? condition : null;

  SaleCar.findAll({ where })
    .then((data) => res.send(data))
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving sale cars.",
      })
    );
};

// Получить позицию продажи по id
exports.findOne = (req, res) => {
  const id = req.params.id;

  SaleCar.findByPk(id)
    .then((data) => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find SaleCar with id=${id}.` });
    })
    .catch(() =>
      res.status(500).send({ message: `Error retrieving SaleCar with id=${id}` })
    );
};

// Обновить позицию продажи по id
exports.update = (req, res) => {
  const id = req.params.id;

  SaleCar.update(req.body, { where: { id } })
    .then((num) => {
      if (num == 1) res.send({ message: "SaleCar was updated successfully." });
      else res.send({ message: `Cannot update SaleCar with id=${id}.` });
    })
    .catch(() =>
      res.status(500).send({ message: `Error updating SaleCar with id=${id}` })
    );
};

// Удалить позицию продажи по id
exports.delete = (req, res) => {
  const id = req.params.id;

  SaleCar.destroy({ where: { id } })
    .then((num) => {
      if (num == 1) res.send({ message: "SaleCar was deleted successfully!" });
      else res.send({ message: `Cannot delete SaleCar with id=${id}.` });
    })
    .catch(() =>
      res.status(500).send({ message: `Could not delete SaleCar with id=${id}` })
    );
};

// Удалить все позиции продаж
exports.deleteAll = (req, res) => {
  SaleCar.destroy({ where: {}, truncate: false })
    .then((nums) =>
      res.send({ message: `${nums} SaleCar were deleted successfully!` })
    )
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while removing all SaleCar.",
      })
    );
};
