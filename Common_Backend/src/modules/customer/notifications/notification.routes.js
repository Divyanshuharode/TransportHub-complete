const express = require("express");
const router = express.Router();
const auth = require("../../../middleware/customerAuthMiddleware");
const { getCustomerNotifications, markCustomerNotificationRead } = require("./notification.controller");

router.get("/api/customer/notifications", auth, getCustomerNotifications);
router.patch("/api/customer/notifications/:notification_id/read", auth, markCustomerNotificationRead);

module.exports = router;
