const Joi = require("joi");

const validate = (schema) => (req, res, next) => {

    const { error } = schema.validate(req.body);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error.details[0].message
        });
    }

    next();
};


const validateAddTransporter = validate(
    Joi.object({
        transporter_name: Joi.string().min(2).max(100).required(),
        email: Joi.string().email().required(),
        mobile_number: Joi.string().pattern(/^[0-9]{10,12}$/).required(),
        password: Joi.string().min(8).max(100).required()
    })
);


const validateUpdateTransporter = validate(
    Joi.object({
        transporter_name: Joi.string().min(2).max(100).required(),
        email: Joi.string().email().required(),
        mobile_number: Joi.string().pattern(/^[0-9]{10,12}$/).required()
    })
);


const validateTransporterStatus = validate(
    Joi.object({
        account_status: Joi.string()
            .valid("ACTIVE", "INACTIVE", "PENDING", "BLOCKED")
            .required()
    })
);


module.exports = {
    validateAddTransporter,
    validateUpdateTransporter,
    validateTransporterStatus
};