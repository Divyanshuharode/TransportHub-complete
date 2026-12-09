const connection = require("../../../config/db.config");
const generateUUID = require("../../../utility/uuid");

const saveTrackingLocationModel = async (transporterId, bookingId, data) => {
    const [booking] = await connection.promise().query(
        `SELECT booking_id FROM bookings b
         JOIN booking_assignment ba ON ba.booking_id = b.booking_id
         WHERE b.booking_id = ? AND ba.transporter_id = ?
         AND ba.status = 'ACCEPTED' AND b.status = 'IN_TRANSIT' LIMIT 1`,
        [bookingId, transporterId]
    );
    if (!booking.length) throw new Error("Active trip not found");

    await connection.promise().query(
        `INSERT INTO booking_tracking
         (location_id, booking_id, transporter_id, latitude, longitude, speed, heading)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [generateUUID(), bookingId, transporterId, data.latitude, data.longitude, data.speed ?? null, data.heading ?? null]
    );
    return { booking_id: bookingId, latitude: data.latitude, longitude: data.longitude };
};

const getCustomerBookingTrackingModel = async (customerId, bookingId) => {
    const [rows] = await connection.promise().query(
        `SELECT b.booking_id, b.booking_number, b.status,
                bt.latitude, bt.longitude, bt.speed, bt.heading, bt.recorded_at
         FROM bookings b
         LEFT JOIN booking_tracking bt ON bt.location_id = (
             SELECT t.location_id FROM booking_tracking t
             WHERE t.booking_id = b.booking_id ORDER BY t.recorded_at DESC LIMIT 1
         )
         WHERE b.customer_id = ? AND b.booking_id = ? LIMIT 1`,
        [customerId, bookingId]
    );
    return rows[0] || null;
};

module.exports = { saveTrackingLocationModel, getCustomerBookingTrackingModel };
