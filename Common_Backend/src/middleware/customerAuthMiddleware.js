const jwt = require("jsonwebtoken");

const customerAuthMiddleware = (req, res, next) => {
    const token = req.cookies?.customerToken;

    if (!token) {
        return res.status(401).json({ success: false, message: "Please login first" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.customerId = decoded.customer_id;
        req.customerRole = decoded.role;

        next();
    } catch (err) {
        return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }
};

module.exports = customerAuthMiddleware;