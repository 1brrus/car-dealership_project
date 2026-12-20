const db = require("../models");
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
        message: err.message || "Some error occurred while creating the Car.",
      })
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
        message: err.message || "Some error occurred while retrieving cars.",
      })
    );
};

// Получить автомобиль по id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Car.findByPk(id)
    .then((data) => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Car with id=${id}.` });
    })
    .catch(() =>
      res.status(500).send({ message: `Error retrieving Car with id=${id}` })
    );
};

// Обновить автомобиль по id
exports.update = (req, res) => {
  const id = req.params.id;

  Car.update(req.body, { where: { id } })
    .then((num) => {
      if (num == 1) res.send({ message: "Car was updated successfully." });
      else res.send({ message: `Cannot update Car with id=${id}.` });
    })
    .catch(() =>
      res.status(500).send({ message: `Error updating Car with id=${id}` })
    );
};

// Удалить автомобиль по id
exports.delete = (req, res) => {
  const id = req.params.id;

  Car.destroy({ where: { id } })
    .then((num) => {
      if (num == 1) res.send({ message: "Car was deleted successfully!" });
      else res.send({ message: `Cannot delete Car with id=${id}.` });
    })
    .catch(() =>
      res.status(500).send({ message: `Could not delete Car with id=${id}` })
    );
};

// Удалить все автомобили
exports.deleteAll = (req, res) => {
  Car.destroy({ where: {}, truncate: false })
    .then((nums) =>
      res.send({ message: `${nums} Car were deleted successfully!` })
    )
    .catch((err) =>
      res.status(500).send({
        message: err.message || "Some error occurred while removing all Car.",
      })
    );
};
