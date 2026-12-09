const express = require("express");
const availableResourcesRoutes = express.Router();

const {
    getAvailableVehicles,
    getAvailableDrivers
} = require("./availableResources.controller");

const {
    transporterAuthMiddleware
} = require("../../../middleware/transporterAuthMiddleware");

availableResourcesRoutes.get("/api/transporter/availableVehicles", transporterAuthMiddleware, getAvailableVehicles);

availableResourcesRoutes.get("/api/transporter/availableDrivers", transporterAuthMiddleware, getAvailableDrivers);

module.exports = availableResourcesRoutes;