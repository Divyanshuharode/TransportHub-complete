const argon2 = require("argon2");
const generateUUID = require("../../../utility/uuid");
const sendEmail = require("../../../utility/sendEmail");

const {
    getUsersModel,
    addUserModel,
    assignRoleModel,
    deleteUserModel,
    updateStatusModel,
    getUserByIdModel,
    updateUserModel
} = require("./user.model");

// COMMON EMAIL FUNCTION
const sendUserEmail = async (email, subject, message, name) => {
    try {
        await sendEmail({
            to: email,
            subject,
            html: `
                <h2>Hello ${name},</h2>
                <p>${message}</p>
                <p>Regards,<br>Transport Hub Team</p>
            `
        });
    } catch (error) {
        console.log("Email sending failed:", error.message);
    }
};

// GET USERS
const getusers = (req, res, next) => {
    getUsersModel((err, result) => {
        if (err) return next(err);

        res.send({
            success: true,
            message: "Users fetched successfully",
            data: result
        });
    });
};

// ADD USER
const adduser = async (req, res, next) => {
    try {
        const user_id = generateUUID();
        const hashPassword = await argon2.hash(req.body.password, 10);

        const data = {
            user_id,
            full_name: req.body.full_name,
            email: req.body.email,
            password: hashPassword
        };

        addUserModel(data, (err, result) => {
            if (err) return next(err);

            assignRoleModel(user_id, req.body.role_id, async (err) => {
                if (err) return next(err);

                await sendUserEmail(
                    data.email,
                    "Transport Hub - Account Created",
                    "Your employee account has been successfully created. You can now log in to Transport Hub.",
                    data.full_name
                );

                res.send({
                    success: true,
                    message: "User added and role assigned successfully",
                    data: { user_id, ...result }
                });
            });
        });

    } catch (err) {
        next(err);
    }
};

// DELETE USER
const deleteuser = (req, res, next) => {
    deleteUserModel(req.params.user_id, (err, result) => {
        if (err) return next(err);

        if (result?.protectedAdmin) {
            return res.status(403).send({
                success: false,
                message: "SUPER_ADMIN account cannot be deleted",
                data: null
            });
        }

        res.send({
            success: true,
            message: "User deleted successfully",
            data: result
        });
    });
};

// UPDATE USER STATUS
const updateStatus = (req, res, next) => {
    updateStatusModel(
        req.params.user_id,
        req.body.account_status,
        (err, result) => {
            if (err) return next(err);

            if (result?.protectedAdmin) {
                return res.status(403).send({
                    success: false,
                    message: "SUPER_ADMIN account status cannot be changed",
                    data: null
                });
            }

            getUserByIdModel(req.params.user_id, async (err, user) => {
                if (err) return next(err);

                if (user.length) {
                    const accountStatus = req.body.account_status;
                    await sendUserEmail(
                        user[0].email,
                        `Transport Hub - Account ${accountStatus}`,
                        `Your account status has been changed to ${accountStatus}.`,
                        user[0].full_name
                    );
                }

                res.send({
                    success: true,
                    message: "Status updated successfully",
                    data: result
                });
            });
        }
    );
};

// GET USER BY ID
const getusersById = (req, res, next) => {
    getUserByIdModel(req.params.user_id, (err, result) => {
        if (err) return next(err);

        if (!result.length) {
            return res.status(404).send({
                success: false,
                message: "User not found",
                data: null
            });
        }

        res.send({
            success: true,
            message: "User information fetched successfully",
            data: result[0]
        });
    });
};

// UPDATE USER DETAILS
const updateuser = (req, res, next) => {
    updateUserModel(req.params.user_id, req.body, (err, result) => {
        if (err) return next(err);

        if (!result.affectedRows) {
            return res.status(404).send({
                success: false,
                message: "User not found",
                data: null
            });
        }

        getUserByIdModel(req.params.user_id, async (err, user) => {
            if (err) return next(err);

            console.log(user);
            if (user.length) {
                await sendUserEmail(
                    user[0].email,
                    "Transport Hub - Profile Updated",
                    "Your employee account details have been successfully updated.",
                );
            }

            res.send({
                success: true,
                message: "User updated successfully",
                data: result
            });
        });
    });
};

module.exports = {
    getusers,
    adduser,
    deleteuser,
    updateStatus,
    getusersById,
    updateuser
};