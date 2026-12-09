const express = require("express");
const {
    registerCustomer,
    loginCustomer,
    logoutCustomer,
    requestPasswordReset,
    resetPassword
} = require("./auth.controller");

const { validateRegister, validateLogin, validateForgotPassword, validateResetPassword } = require("./auth.validation");

const router = express.Router();

router.post("/api/registerCustomer", validateRegister, registerCustomer);

router.post("/api/loginCustomer", validateLogin, loginCustomer);

router.post("/api/customer/logout", logoutCustomer);

router.post("/api/customer/forgot-password", validateForgotPassword, requestPasswordReset);

router.post("/api/customer/reset-password", validateResetPassword, resetPassword);

module.exports = router;
