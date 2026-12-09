const { saveTrackingLocationModel, getCustomerBookingTrackingModel } = require("./tracking.model");

const updateTrackingLocation = async (req, res, next) => {
    try {
        const { latitude, longitude, speed, heading } = req.body;
        if (!Number.isFinite(Number(latitude)) || Number(latitude) < -90 || Number(latitude) > 90 ||
            !Number.isFinite(Number(longitude)) || Number(longitude) < -180 || Number(longitude) > 180) {
            return res.status(400).json({ success: false, message: "Valid latitude and longitude are required" });
        }
        const data = await saveTrackingLocationModel(req.transporterId, req.params.booking_id, { latitude, longitude, speed, heading });
        return res.status(201).json({ success: true, message: "Location updated", data });
    } catch (error) {
        if (error.message === "Active trip not found") return res.status(404).json({ success: false, message: error.message });
        next(error);
    }
};

const getBookingTracking = async (req, res, next) => {
    try {
        const data = await getCustomerBookingTrackingModel(req.customerId, req.params.booking_id);
        if (!data) return res.status(404).json({ success: false, message: "Booking not found" });
        return res.status(200).json({ success: true, data });
    } catch (error) { next(error); }
};

module.exports = { updateTrackingLocation, getBookingTracking };
