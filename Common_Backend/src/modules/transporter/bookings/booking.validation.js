
const Joi = require("joi");

const updateBookingRequestSchema = Joi.object({
    assignment_id: Joi.string().guid().required(),
    status: Joi.string().valid("ACCEPTED", "REJECTED").required()
});

const assignVehicleDriverSchema = Joi.object({
    booking_id: Joi.string().guid().required(),
    vehicle_id: Joi.string().guid().required(),
    driver_id: Joi.string().guid().required()
});

const updateBookingStatusSchema = Joi.object({
    booking_id: Joi.string().guid().required(),
    status: Joi.string().valid("IN_TRANSIT", "DELIVERED", "CANCELLED").required()
});


const validateBooking = (schema) => (req, res, next) => {
    const { error } = schema.validate(req.body);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error.details[0].message
        });
    }

    next();
};


module.exports = {
    validateUpdateBookingRequest: validateBooking(updateBookingRequestSchema),
    validateAssignVehicleDriver: validateBooking(assignVehicleDriverSchema),
    validateUpdateBookingStatus: validateBooking(updateBookingStatusSchema)
};
