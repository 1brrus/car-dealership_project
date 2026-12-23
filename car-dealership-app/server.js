require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({ origin: "http://localhost:8081" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

require("./app/routes/car-category.routes.js")(app);
require("./app/routes/car.routes.js")(app);
require("./app/routes/pricelist.routes.js")(app);
require("./app/routes/pricelist-car.routes.js")(app);
require("./app/routes/sale.routes.js")(app);
require("./app/routes/sale-car.routes.js")(app);

const db = require("./app/models");
db.sequelize
    .sync()
    .then(() => {
        console.log("Synced db.");
    })
    .catch((err) => {
        console.log("Failed to sync db: " + err.message);
    });

app.get("/", (req, res) => {
    res.json({ message: "Welcome to car-dealership application." });
});

const PORT = process.env.NODE_DOCKER_PORT || 8080;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}.`);
});
