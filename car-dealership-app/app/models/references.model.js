module.exports = (db) => {
  // CarCategory (иерархия категорий: подкатегория -> базовая категория)
  db.carCategory.belongsTo(db.carCategory, { foreignKey: "baseCategoryId" });

  // Car -> CarCategory
  db.car.belongsTo(db.carCategory, { foreignKey: "carCategoryId" });

  // PricelistCar -> Pricelist и Car
  db.pricelistCar.belongsTo(db.pricelist, { foreignKey: "pricelistId" });
  db.pricelistCar.belongsTo(db.car, { foreignKey: "carId" });

  // Sale -> Pricelist
  db.sale.belongsTo(db.pricelist, { foreignKey: "pricelistId" });

  // SaleCar -> Sale и Car
  db.saleCar.belongsTo(db.sale, { foreignKey: "saleId" });
  db.saleCar.belongsTo(db.car, { foreignKey: "carId" });
};
