
const express = require("express");
const transporterRoutes = express.Router();

const {
    addTransporter,
    allTransporters,
    transporterStats,
    updateTransporter,
    updateTransporterStatus,
    approveProfile,
    rejectProfile,
    getTransporterProfileDetails
} = require("./transporter.controller");

const {
    validateAddTransporter,
    validateUpdateTransporter,
    validateTransporterStatus
} = require("./transporter.validation");


transporterRoutes.post("/api/addTransporter", validateAddTransporter, addTransporter);

transporterRoutes.get("/api/allTransporter", allTransporters);

transporterRoutes.get("/api/transporterStats", transporterStats);

transporterRoutes.put("/api/updateTransporter/:transporter_id", validateUpdateTransporter, updateTransporter);

transporterRoutes.patch("/api/updateTransporterStatus/:transporter_id", validateTransporterStatus, updateTransporterStatus);


// Approve and Reject Profile
transporterRoutes.patch("/api/approveProfile/:transporter_id", approveProfile);

transporterRoutes.patch("/api/rejectProfile/:transporter_id", rejectProfile);


// Get Complete Transporter Profile
transporterRoutes.get("/api/transporterProfileDetails/:transporter_id", getTransporterProfileDetails);

module.exports = transporterRoutes;
