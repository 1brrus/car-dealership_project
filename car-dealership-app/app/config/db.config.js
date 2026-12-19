module.exports = {
  HOST: process.env.DB_HOST || "localhost",
  USER: process.env.DB_USER || "car-dealership",
  PASSWORD: process.env.DB_PASSWORD || "123",
  DB: process.env.DB_NAME || "car_dealership",
  PORT: Number(process.env.DB_PORT) || 5432,
  dialect: "postgres",
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  }
};
