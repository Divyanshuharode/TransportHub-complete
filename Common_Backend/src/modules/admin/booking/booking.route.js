const express = require("express");
const adminBookingRoutes = express.Router();

const {
    getBookingRequests,
    getActiveTransporters,
    assignTransporter,
    getBookingHistory
} = require("./booking.controller");

const { adminAuthMiddleware } = require("../../../middleware/adminAuthMiddleware");
const { validateAssignment } = require("./booking.validation");

adminBookingRoutes.get("/api/admin/bookingRequests", adminAuthMiddleware, getBookingRequests);

adminBookingRoutes.get("/api/admin/activeTransporters", adminAuthMiddleware, getActiveTransporters);

adminBookingRoutes.post("/api/admin/assignTransporter", adminAuthMiddleware, validateAssignment, assignTransporter);

adminBookingRoutes.get("/api/admin/bookingHistory", adminAuthMiddleware, getBookingHistory);


module.exports = adminBookingRoutes;