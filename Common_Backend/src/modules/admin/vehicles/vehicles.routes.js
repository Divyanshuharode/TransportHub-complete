
const express = require("express");
const vehicleRoutes = express.Router();

const {
    getVehicles,
    getVehicleById,
    addVehicle,
    updateVehicle,
    deleteVehicle,
    updateVehicleStatus,
    updateVehicleApproval
} = require("./vehicles.controller");

// EXISTING VEHICLE ROUTES
vehicleRoutes.get("/api/vehicles", getVehicles);
vehicleRoutes.get("/api/vehicles/:vehicle_id", getVehicleById);
vehicleRoutes.post("/api/vehicles", addVehicle);
vehicleRoutes.put("/api/vehicles/:vehicle_id", updateVehicle);
vehicleRoutes.delete("/api/vehicles/:vehicle_id", deleteVehicle);

// ADMIN ROUTES
vehicleRoutes.patch("/api/vehicles/:vehicle_id/status", updateVehicleStatus);
vehicleRoutes.patch("/api/vehicles/:vehicle_id/approval", updateVehicleApproval);


module.exports = vehicleRoutes;
