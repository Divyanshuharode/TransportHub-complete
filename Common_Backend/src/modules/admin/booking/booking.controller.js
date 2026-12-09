
const {
    getBookingRequestsModel,
    getActiveTransportersModel,
    assignTransporterModel,
    getBookingHistoryModel
} = require("./booking.model");

const generateUUID = require("../../../utility/uuid");


const getBookingRequests = async (req, res, next) => {
    try {
        const data = await getBookingRequestsModel();

        return res.status(200).json({
            success: true,
            message: "Booking requests fetched successfully",
            data
        });
    } catch (error) {
        next(error);
    }
};


const getActiveTransporters = async (req, res, next) => {
    try {
        const data = await getActiveTransportersModel();

        return res.status(200).json({
            success: true,
            message: "Active transporters fetched successfully",
            data
        });
    } catch (error) {
        next(error);
    }
};


const assignTransporter = async (req, res, next) => {
    try {
        const data = {
            assignment_id: generateUUID(),
            booking_id: req.body.booking_id,
            transporter_id: req.body.transporter_id,
            total_amount: Number(req.body.total_amount)
        };

        const result = await assignTransporterModel(data);

        return res.status(200).json({
            success: true,
            message: "Transporter assigned successfully",
            data: result
        });

    } catch (error) {
        const messages = [
            "Booking not available for assignment",
            "Booking already assigned to a transporter",
            "Active transporter not found",
            "Transporter is not active or profile is not approved"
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


const getBookingHistory = async (req, res, next) => {
    try {
        const data = await getBookingHistoryModel();

        return res.status(200).json({
            success: true,
            message: "Booking history fetched successfully",
            data
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getBookingRequests,
    getActiveTransporters,
    assignTransporter,
    getBookingHistory
};
