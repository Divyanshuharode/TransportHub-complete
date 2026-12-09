// const jwt = require("jsonwebtoken");

// const adminAuthMiddleware = (req, res, next) => {
//     const token = req.cookies?.adminToken;
//     if (!token) {
//         return res.status(401).json({ success: false, message: "Authentication required" });
//     }

//     try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);

//         req.admin = decoded;

//         next();
//     } catch (error) {
//         return res.status(401).json({ success: false, message: "Invalid or expired token" });
//     }
// };

// module.exports = { adminAuthMiddleware };
const jwt = require("jsonwebtoken");

const adminAuthMiddleware = (req, res, next) => {

    const token =
        req.cookies?.adminToken ||
        req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Authentication required"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.admin = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};

module.exports = { adminAuthMiddleware };