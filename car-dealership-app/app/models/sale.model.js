const { DataTypes } = require("sequelize");

module.exports = (sequelize, Sequelize) => {
    const Sale = sequelize.define("sale", {
        saleDate: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        invoiceDate: {
            type: DataTypes.DATE,
        },
        pricelistId: {
            type: Sequelize.INTEGER,
            allowNull: false,
        },
    });
    return Sale;
};
