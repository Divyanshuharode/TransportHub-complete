
const {
    getTransportRequestsModel,
    updateBookingRequestModel,
    getMyBookingsModel,
    assignVehicleDriverModel,
    updateBookingStatusModel
} = require("./booking.model");


const getTransportRequests = async (req, res, next) => {
    try {
        const data = await getTransportRequestsModel(req.transporterId);

        return res.status(200).json({
            success: true,
            message: "Transport requests fetched successfully",
            data
        });
    } catch (error) {
        next(error);
    }
};


const updateBookingRequest = async (req, res, next) => {
    try {
        const data = {
            assignment_id: req.body.assignment_id,
            transporter_id: req.transporterId,
            status: req.body.status
        };

        const result = await updateBookingRequestModel(data);

        return res.status(200).json({
            success: true,
            message: `Booking ${data.status.toLowerCase()} successfully`,
            data: result
        });

    } catch (error) {
        if (error.message === "Booking request not found or already processed") {
            return res.status(404).json({
                success: false,
                message: error.message
            });
        }

        next(error);
    }
};


const getMyBookings = async (req, res, next) => {
    try {
        const data = await getMyBookingsModel(req.transporterId);

        return res.status(200).json({
            success: true,
            message: "My bookings fetched successfully",
            data
        });
    } catch (error) {
        next(error);
    }
};


const assignVehicleDriver = async (req, res, next) => {
    try {
        const data = {
            booking_id: req.body.booking_id,
            vehicle_id: req.body.vehicle_id,
            driver_id: req.body.driver_id,
            transporter_id: req.transporterId
        };

        const result = await assignVehicleDriverModel(data);

        return res.status(200).json({
            success: true,
            message: "Vehicle and driver assigned successfully",
            data: result
        });

    } catch (error) {
        const messages = [
            "Accepted booking not found",
            "Vehicle and driver already assigned",
            "Vehicle not available or not approved",
            "Driver not available"
        ];

        if (messages.includes(error.message)) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        next(error);
    }
};


const updateBookingStatus = async (req, res, next) => {
    try {
        const data = {
            booking_id: req.body.booking_id,
            status: req.body.status,
            transporter_id: req.transporterId
        };

        const result = await updateBookingStatusModel(data);

        return res.status(200).json({
            success: true,
            message: "Booking status updated successfully",
            data: result
        });

    } catch (error) {
        const messages = [
            "Booking not found",
            "Invalid booking status transition",
            "Please assign vehicle and driver first"
        ];

        if (messages.includes(error.message)) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        next(error);
    }
};


module.exports = {
    getTransportRequests,
    updateBookingRequest,
    getMyBookings,
    assignVehicleDriver,
    updateBookingStatus
};
