
const argon2 = require("argon2");
const generateUUID = require("../../../utility/uuid");
const sendEmail = require("../../../utility/sendEmail");

const {
    getCustomersModel,
    totalCustomersModel,
    activeCustomersModel,
    inActiveCustomersModel,
    addCustomerModel,
    updateCustomerModel,
    deleteCustomerModel,
    getCustomerStatusModel
} = require("./customer.model");

const getCustomers = (req, res, next) => {
    getCustomersModel((err, result) => {
        if (err) return next(err);

        return res.status(200).json({
            success: true,
            data: result
        });
    });
};

const totalCustomers = (req, res, next) => {
    totalCustomersModel((err, result) => {
        if (err) return next(err);

        return res.status(200).json({
            success: true,
            data: result[0]
        });
    });
};

const activeCustomers = (req, res, next) => {
    activeCustomersModel((err, result) => {
        if (err) return next(err);

        return res.status(200).json({
            success: true,
            data: result[0]
        });
    });
};

const inActiveCustomers = (req, res, next) => {
    inActiveCustomersModel((err, result) => {
        if (err) return next(err);

        return res.status(200).json({
            success: true,
            data: result[0]
        });
    });
};

const addCustomers = async (req, res, next) => {
    try {
        const { customer_name, email, mobile_number, password } = req.body;

        if (!customer_name || !email || !mobile_number || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const hashedPassword = await argon2.hash(password);

        const data = {
            customer_id: generateUUID(),
            customer_name,
            email,
            mobile_number,
            password: hashedPassword
        };

        addCustomerModel(data, (err, result) => {
            if (err) return next(err);

            return res.status(201).json({
                success: true,
                message: "Customer added successfully"
            });
        });

    } catch (error) {
        next(error);
    }
};

const updateCustomer = (req, res, next) => {
    const { customer_id } = req.params;
    const { customer_name, email, mobile_number, account_status } = req.body;

    if (!customer_name || !email || !mobile_number || !account_status) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const allowedStatus = ["ACTIVE", "INACTIVE", "BLOCKED"];

    if (!allowedStatus.includes(account_status)) {
        return res.status(400).json({
            success: false,
            message: "Invalid account status"
        });
    }

    getCustomerStatusModel(customer_id, (err, result) => {
        if (err) return next(err);

        if (result.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        const oldCustomer = result[0];
        const oldStatus = oldCustomer.account_status;

        const data = {
            customer_name,
            email,
            mobile_number,
            account_status
        };

        updateCustomerModel(customer_id, data, async (err, result) => {
            if (err) return next(err);

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Customer not found"
                });
            }

            if (oldStatus !== account_status) {
                let subject = "";
                let message = "";

                if (account_status === "ACTIVE") {
                    subject = "Transport Hub - Account Activated";

                    message = `
Hello ${customer_name},

Your Transport Hub account has been activated successfully.

You can now log in and use our services.

Thank you,
Transport Hub Team
                    `;
                }

                else if (account_status === "BLOCKED") {
                    subject = "Transport Hub - Account Blocked";

                    message = `
Hello ${customer_name},

Your Transport Hub account has been blocked by the administrator.

You will not be able to use your account services.

For assistance, please contact our support team.

Thank you,
Transport Hub Team
                    `;
                }

                if (subject && message) {
                    try {
                        await sendEmail(email, subject, message);
                        console.log("Customer status email sent");
                    } catch (mailErr) {
                        console.error("Customer status email failed:", mailErr);
                    }
                }
            }

            return res.status(200).json({
                success: true,
                message: "Customer updated successfully"
            });
        });
    });
};

const deleteCustomer = (req, res, next) => {
    const { customer_id } = req.params;

    deleteCustomerModel(customer_id, (err, result) => {
        if (err) return next(err);

        return res.status(200).json({
            success: true,
            message: "Customer deleted successfully"
        });
    });
};

module.exports = {
    getCustomers,
    totalCustomers,
    activeCustomers,
    inActiveCustomers,
    addCustomers,
    updateCustomer,
    deleteCustomer
};
