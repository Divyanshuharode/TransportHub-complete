const { transporterAuthMiddleware } = require('../../../middleware/transporterAuthMiddleware')
const {
    addVehicle,
    getVehicles,
    vehiclesCount,
    updateVehicle,
    updateTransporterVehicleStatus
} = require("./vehicle.controller");

const express = require("express");
const vehicleRoute = express.Router();

vehicleRoute.post("/api/addvehicle", transporterAuthMiddleware, addVehicle);
vehicleRoute.post("/api/getvehicles", transporterAuthMiddleware, getVehicles);
vehicleRoute.post("/api/vehicles/count", transporterAuthMiddleware, vehiclesCount);
vehicleRoute.post("/api/updatevehicle/:vehicle_id", transporterAuthMiddleware, updateVehicle);

// TRANSPORTER: UPDATE OWN VEHICLE STATUS
vehicleRoute.patch("/api/transporter/vehicles/:vehicle_id/status", transporterAuthMiddleware, updateTransporterVehicleStatus);

module.exports = vehicleRoute;
