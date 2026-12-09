
const Joi = require("joi");


const validateAssignment = (req, res, next) => {
    const schema = Joi.object({
        booking_id: Joi.string().guid().required(),
        transporter_id: Joi.string().guid().required(),
        total_amount: Joi.number().positive().precision(2).required()
    });

    const { error } = schema.validate(req.body);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error.details[0].message
        });
    }

    next();
};


module.exports = { validateAssignment };
