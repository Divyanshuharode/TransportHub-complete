const express = require("express");
const router = express.Router();
const { transporterAuthMiddleware } = require("../../../middleware/transporterAuthMiddleware");
const customerAuth = require("../../../middleware/customerAuthMiddleware");
const { updateTrackingLocation, getBookingTracking } = require("./tracking.controller");

router.post("/api/transporter/bookings/:booking_id/location", transporterAuthMiddleware, updateTrackingLocation);
router.get("/api/customer/bookings/:booking_id/tracking", customerAuth, getBookingTracking);

module.exports = router;
