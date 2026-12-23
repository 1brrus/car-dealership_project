require("dotenv").config();
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");

const PORT = process.env.NODE_DOCKER_PORT || 6868;

const app = express();

app.use(cors({ origin: "http://localhost:6868" }));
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


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}.`);
});

const swaggerOptions = {
    swaggerDefinition: {
        openapi: "3.0.0",
        info: {
            title: "Car Dealership API",
            version: "1.0.0",
            description: "API documentation for car-dealership_project",
        },
        servers: [
            {
                url: `http://localhost:${PORT}`,
            },
        ],
    },
    apis: ["./app/routes/*.routes.js"],
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));
