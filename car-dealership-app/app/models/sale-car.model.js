const { DataTypes } = require("sequelize");

module.exports = (sequelize, Sequelize) => {
    const SaleCar = sequelize.define("salecar", {
        amount: {
            type: DataTypes.DOUBLE,
            allowNull: false,
        },
        saleId: {
            type: Sequelize.INTEGER,
            allowNull: false,
        },
        carId: {
            type: Sequelize.INTEGER,
            allowNull: false,
        },
    });

    return SaleCar;
};
