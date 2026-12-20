module.exports = (sequelize, Sequelize) => {
    const CarCategory = sequelize.define("carcategory", {
        name: { type: Sequelize.STRING },
        description: { type: Sequelize.STRING },
        baseCategoryId: { type: Sequelize.INTEGER },
    });

    return CarCategory;
};
