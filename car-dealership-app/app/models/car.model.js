module.exports = (sequelize, Sequelize) => {
    const Car = sequelize.define("car", {
        brand: {
            type: Sequelize.STRING,
            allowNull: false,
        },
        vin: {
            type: Sequelize.STRING,
        },
        description: {
            type: Sequelize.STRING,
        },
        articul: {
            type: Sequelize.STRING,
        },
        carCategoryId: {
            type: Sequelize.INTEGER,
        },
    });

    return Car;
};
