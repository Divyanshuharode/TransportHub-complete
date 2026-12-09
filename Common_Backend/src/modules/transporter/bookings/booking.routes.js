
const express = require("express");
const transporterBookingRoutes = express.Router();

const {
    getTransportRequests,
    updateBookingRequest,
    getMyBookings,
    assignVehicleDriver,
    updateBookingStatus
} = require("./booking.controller");

const {
    validateUpdateBookingRequest,
    validateAssignVehicleDriver,
    validateUpdateBookingStatus
} = require("./booking.validation");

const { transporterAuthMiddleware } = require("../../../middleware/transporterAuthMiddleware");

transporterBookingRoutes.post("/api/transporter/transportRequests", transporterAuthMiddleware, getTransportRequests);

transporterBookingRoutes.patch(
    "/api/transporter/updateBookingRequest",
    transporterAuthMiddleware,
    validateUpdateBookingRequest,
    updateBookingRequest
);

transporterBookingRoutes.get("/api/transporter/myBookings", transporterAuthMiddleware, getMyBookings);

transporterBookingRoutes.patch(
    "/api/transporter/assignVehicleDriver",
    transporterAuthMiddleware,
    validateAssignVehicleDriver,
    assignVehicleDriver
);

transporterBookingRoutes.patch(
    "/api/transporter/updateBookingStatus",
    transporterAuthMiddleware,
    validateUpdateBookingStatus,
    updateBookingStatus
);


module.exports = transporterBookingRoutes;
