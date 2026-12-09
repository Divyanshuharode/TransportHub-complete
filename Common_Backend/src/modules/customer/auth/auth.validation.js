const Joi = require("joi");

const make = (schema) => (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
        abortEarly: true,
        stripUnknown: true,
    });

    if (error) {
        return res.status(400).json({
            success: false,
            message: error.details[0].message,
        });
    }

    req.body = value;
    next();
};

const validateRegister = make(
    Joi.object({
        customer_name: Joi.string().trim().min(2).max(100).required(),
        email: Joi.string().trim().email().max(254).required(),
        mobile_number: Joi.string()
            .pattern(/^[0-9]{10,15}$/)
            .required(),
        password: Joi.string().min(8).max(100).required(),
    })
);

const validateLogin = make(
    Joi.object({
        email: Joi.string().trim().email().required(),
        password: Joi.string().required(),
    })
);

const validateForgotPassword = make(
    Joi.object({
        email: Joi.string().trim().email().required(),
    })
);

const validateResetPassword = make(
    Joi.object({
        token: Joi.string().hex().length(64).required(),
        password: Joi.string().min(8).max(100).required(),
    })
);

module.exports = {
    validateRegister,
    validateLogin,
    validateForgotPassword,
    validateResetPassword,
};