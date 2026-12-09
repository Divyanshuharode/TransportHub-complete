const express = require("express");
const driverRoute = express.Router();
const { transporterAuthMiddleware } = require("../../../middleware/transporterAuthMiddleware");
const { addDriver, getDrivers, updateDriver, deleteDriver } = require("./driver.controller");

driverRoute.post("/api/addDriver", addDriver);
driverRoute.post("/api/getDrivers", getDrivers);
driverRoute.put("/api/updateDriver/:driver_id", updateDriver);
driverRoute.delete("/api/deleteDriver/:driver_id", deleteDriver);

module.exports = driverRoute;