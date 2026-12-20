const { DataTypes } = require("sequelize");

module.exports = (sequelize, Sequelize) => {
    const PriceList = sequelize.define("pricelist", {
        category: {
            type: Sequelize.STRING,
            allowNull: false,
        },
        date: {
            type: DataTypes.DATE,
            alloNull: false,
        },
    });

    return PriceList;
};
