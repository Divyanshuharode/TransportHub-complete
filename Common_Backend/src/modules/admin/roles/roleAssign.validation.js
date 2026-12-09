const joi = require("joi");

const roleAssignSchema = joi.object({
    user_id: joi.string().guid({ version: ["uuidv4"] }).required(),
    role_id: joi.string().guid({ version: ["uuidv4"] }).required()
});

const roleAssignValidation = (req, res, next) => {
    const result = roleAssignSchema.validate(req.body);

    if (result.error) {
        return res.status(400).send({
            success: false,
            message: result.error.message,
            data: null
        });
    }

    next();
};

module.exports = roleAssignValidation;