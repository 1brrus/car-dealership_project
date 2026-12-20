const { DataTypes } = require("sequelize");

module.exports = (sequelize, Sequelize) => {
    const PricelistCar = sequelize.define("pricelistcar", {
        price: {
            type: DataTypes.DOUBLE,
            allowNull: false,
        },
        pricelistId: {
            type: Sequelize.INTEGER,
            allowNull: false,
        },
        carId: {
            type: Sequelize.INTEGER,
            allowNull: false,
        },
    });

    return PricelistCar;
};
