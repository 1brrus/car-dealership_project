module.exports = (sequelize, Sequelize) => {
  const Car = sequelize.define("car", {
    title: {
      type: Sequelize.STRING,
      allowNull: false
    },
    description: {
      type: Sequelize.STRING
    },
    available: {
      type: Sequelize.BOOLEAN,
      defaultValue: true
    }
  });

  return Car;
};
