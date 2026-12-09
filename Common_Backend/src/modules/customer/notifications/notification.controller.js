const { getCustomerNotificationsModel, markCustomerNotificationReadModel } = require("./notification.model");

const getCustomerNotifications = async (req, res, next) => {
    try {
        const data = await getCustomerNotificationsModel(req.customerId);
        return res.status(200).json({ success: true, data });
    } catch (error) { next(error); }
};

const markCustomerNotificationRead = async (req, res, next) => {
    try {
        const updated = await markCustomerNotificationReadModel(req.customerId, req.params.notification_id);
        if (!updated) return res.status(404).json({ success: false, message: "Notification not found" });
        return res.status(200).json({ success: true, message: "Notification marked as read" });
    } catch (error) { next(error); }
};

module.exports = { getCustomerNotifications, markCustomerNotificationRead };
