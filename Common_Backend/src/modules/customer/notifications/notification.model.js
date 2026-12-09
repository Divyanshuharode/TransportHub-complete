const connection = require("../../../config/db.config");

const getCustomerNotificationsModel = async customerId => {
    const [rows] = await connection.promise().query(
        `SELECT notification_id, booking_id, title, message, is_read, created_at
         FROM customer_notifications
         WHERE customer_id = ?
         ORDER BY created_at DESC
         LIMIT 100`,
        [customerId]
    );
    return rows;
};

const markCustomerNotificationReadModel = async (customerId, notificationId) => {
    const [result] = await connection.promise().query(
        `UPDATE customer_notifications SET is_read = 1
         WHERE notification_id = ? AND customer_id = ?`,
        [notificationId, customerId]
    );
    return result.affectedRows > 0;
};

module.exports = { getCustomerNotificationsModel, markCustomerNotificationReadModel };
