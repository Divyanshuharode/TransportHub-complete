const argon2 = require("argon2");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const connection = require("../../../config/db.config");
const { registerCustomerModel, loginCustomerModel } = require("./auth.model");
const sendEmail = require("../../../utility/sendEmail");
const generateUUID = require("../../../utility/uuid");

/**
 * Register a new customer account and send a welcome email.
 */
const registerCustomer = async (req, res, next) => {
  try {
    const password = await argon2.hash(req.body.password);
    const customer_id = generateUUID();

    const [result] = await registerCustomerModel([
      customer_id,
      req.body.customer_name,
      req.body.email,
      req.body.mobile_number,
      password,
    ]);

    if (process.env.EMAIL_USER) {
      sendEmail(
        req.body.email,
        "Welcome to TransportHub",
        `<h2>Welcome to TransportHub!</h2><p>Hello ${req.body.customer_name}, your account has been created.</p>`
      ).catch((e) => console.log("Welcome email failed:", e.message));
    }

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      data: {
        customer_id: result.insertId,
        customer_name: req.body.customer_name,
        email: req.body.email,
        mobile_number: req.body.mobile_number,
      },
    });
  } catch (e) {
    if (e.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        success: false,
        message: "Email is already registered",
      });
    }
    return next(e);
  }
};

/**
 * Authenticate customer credentials and issue an HTTP-only JWT cookie.
 */
const loginCustomer = async (req, res, next) => {
  try {
    const customer = await loginCustomerModel(req.body.email);

    if (
      !customer ||
      !customer.password ||
      !(await argon2.verify(customer.password, req.body.password))
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (String(customer.account_status).toUpperCase() !== "ACTIVE") {
      return res.status(403).json({
        success: false,
        message: "Your account is not active",
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not configured");
    }

    const token = jwt.sign(
      { customer_id: customer.customer_id, role: "CUSTOMER" },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("customerToken", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return res.json({
      success: true,
      message: "Login successful",
      data: {
        customer_id: customer.customer_id,
        customer_name: customer.customer_name,
        email: customer.email,
        mobile_number: customer.mobile_number,
        role: "CUSTOMER",
      },
    });
  } catch (e) {
    return next(e);
  }
};

/**
 * Clear the customer authentication cookie.
 */
const logoutCustomer = (req, res) => {
  res.clearCookie("customerToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
  });

  return res.json({
    success: true,
    message: "Logged out successfully",
  });
};

/**
 * Generate a 30-minute password reset token and email the reset link.
 */
const requestPasswordReset = async (req, res, next) => {
  try {
    const [rows] = await connection
      .promise()
      .query(
        "SELECT customer_id, customer_name FROM customers WHERE email=? LIMIT 1",
        [req.body.email]
      );

    if (rows.length) {
      const token = crypto.randomBytes(32).toString("hex");
      const hash = crypto.createHash("sha256").update(token).digest("hex");

      await connection
        .promise()
        .query(
          "INSERT INTO customer_password_resets (reset_id, customer_id, token_hash, expires_at) VALUES (?, ?, ?, DATE_ADD(NOW(), INTERVAL 30 MINUTE))",
          [generateUUID(), rows[0].customer_id, hash]
        );

      if (process.env.EMAIL_USER) {
        const url = `${process.env.CLIENT_URL || "http://localhost:3000"}/reset-password?token=${token}`;
        await sendEmail(
          req.body.email,
          "TransportHub password reset",
          `<p>Hello ${rows[0].customer_name},</p><p><a href="${url}">Reset your password</a> (valid for 30 minutes).</p>`
        );
      } else if (process.env.NODE_ENV !== "production") {
        console.log("Customer password reset token:", token);
      }
    }

    return res.json({
      success: true,
      message: "If this email is registered, a password reset link has been sent.",
    });
  } catch (e) {
    return next(e);
  }
};

/**
 * Validate the reset token and update the customer's password within a transaction.
 */
const resetPassword = async (req, res, next) => {
  try {
    const hash = crypto
      .createHash("sha256")
      .update(req.body.token)
      .digest("hex");

    const [rows] = await connection
      .promise()
      .query(
        "SELECT reset_id, customer_id FROM customer_password_resets WHERE token_hash=? AND used_at IS NULL AND expires_at>NOW() LIMIT 1",
        [hash]
      );

    if (!rows.length) {
      return res.status(400).json({
        success: false,
        message: "Reset link is invalid or expired",
      });
    }

    const password = await argon2.hash(req.body.password);
    const conn = await connection.promise().getConnection();

    try {
      await conn.beginTransaction();
      await conn.query(
        "UPDATE customers SET password=? WHERE customer_id=?",
        [password, rows[0].customer_id]
      );
      await conn.query(
        "UPDATE customer_password_resets SET used_at=NOW() WHERE reset_id=?",
        [rows[0].reset_id]
      );
      await conn.commit();
    } catch (e) {
      await conn.rollback();
      throw e;
    } finally {
      conn.release();
    }

    return res.json({
      success: true,
      message: "Password reset successfully",
    });
  } catch (e) {
    return next(e);
  }
};

module.exports = {
  registerCustomer,
  loginCustomer,
  logoutCustomer,
  requestPasswordReset,
  resetPassword,
};