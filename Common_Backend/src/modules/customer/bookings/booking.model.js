
const connection = require("../../../config/db.config");
const generateUUID = require("../../../utility/uuid");

const createBookingModel = async d => {
    const conn = await connection.promise().getConnection();

    try {
        await conn.beginTransaction();

        await conn.query(
            `INSERT INTO bookings
            (booking_id, customer_id, booking_number, pickup_location, drop_location, total_amount, status)
            VALUES (?, ?, ?, ?, ?, 0, 'PENDING')`,
            [d.booking_id, d.customer_id, d.booking_number, d.pickup_location, d.drop_location]
        );

        await conn.query(
            `INSERT INTO customer_booking_details
            (booking_id, goods_type, quantity, truck_type, pickup_date, customer_note)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [d.booking_id, d.goods_type, d.quantity, d.truck_type, d.pickup_date, d.customer_note]
        );

        await conn.query(
            `INSERT INTO customer_booking_status_history
            (history_id, booking_id, changed_by_type, changed_by_id, old_status, new_status, note)
            VALUES (?, ?, 'CUSTOMER', ?, NULL, 'PENDING', 'Booking created')`,
            [generateUUID(), d.booking_id, d.customer_id]
        );

        await conn.query(
            `INSERT INTO customer_notifications
            (notification_id, customer_id, booking_id, title, message)
            VALUES (?, ?, ?, 'Booking created', ?)`,
            [generateUUID(), d.customer_id, d.booking_id,
            `Your booking ${d.booking_number} has been created.`]
        );

        await conn.commit();
        return true;

    } catch (e) {
        await conn.rollback();
        throw e;
    } finally {
        conn.release();
    }
};

const getCustomerBookingsModel = async id => {
    const [rows] = await connection.promise().query(
        `SELECT b.booking_id, b.booking_number, b.pickup_location,
        b.drop_location, d.goods_type, d.quantity, d.truck_type,
        d.pickup_date, d.customer_note, b.total_amount,
        b.status, b.created_at, b.updated_at
        FROM bookings b
        LEFT JOIN customer_booking_details d ON d.booking_id = b.booking_id
        WHERE b.customer_id = ?
        ORDER BY b.created_at DESC`,
        [id]
    );

    return rows;
};

const getCustomerBookingModel = async (id, bid) => {
    const [rows] = await connection.promise().query(
        `SELECT b.booking_id, b.booking_number, b.pickup_location,
        b.drop_location, d.goods_type, d.quantity, d.truck_type,
        d.pickup_date, d.customer_note, d.cancellation_reason,
        b.total_amount, b.status, b.payment_status, b.created_at, b.updated_at
        FROM bookings b
        LEFT JOIN customer_booking_details d ON d.booking_id = b.booking_id
        WHERE b.customer_id = ? AND b.booking_id = ? LIMIT 1`,
        [id, bid]
    );

    if (!rows.length) return null;

    const [history] = await connection.promise().query(
        `SELECT old_status, new_status AS status, note AS description, created_at
        FROM customer_booking_status_history
        WHERE booking_id = ?
        ORDER BY created_at ASC`,
        [bid]
    );

    return { ...rows[0], status_history: history };
};

const cancelCustomerBookingModel = async (id, bid, reason) => {
    const conn = await connection.promise().getConnection();

    try {
        await conn.beginTransaction();

        const [rows] = await conn.query(
            `SELECT status FROM bookings
            WHERE booking_id = ? AND customer_id = ? FOR UPDATE`,
            [bid, id]
        );

        if (!rows.length || !["PENDING", "ASSIGNED", "ACCEPTED"].includes(rows[0].status)) {
            await conn.rollback();
            return null;
        }

        const oldStatus = rows[0].status;

        await conn.query(
            `UPDATE bookings SET status = 'CANCELLED'
            WHERE booking_id = ?`,
            [bid]
        );

        await conn.query(
            `UPDATE customer_booking_details SET cancellation_reason = ?
            WHERE booking_id = ?`,
            [reason, bid]
        );

        await conn.query(
            `INSERT INTO customer_booking_status_history
            (history_id, booking_id, changed_by_type, changed_by_id, old_status, new_status, note)
            VALUES (?, ?, 'CUSTOMER', ?, ?, 'CANCELLED', ?)`,
            [generateUUID(), bid, id, oldStatus, reason || "Cancelled by customer"]
        );

        await conn.query(
            `INSERT INTO customer_notifications
            (notification_id, customer_id, booking_id, title, message)
            VALUES (?, ?, ?, 'Booking cancelled', ?)`,
            [generateUUID(), id, bid, "Your booking has been cancelled."]
        );

        await conn.commit();

        return { booking_id: bid, status: "CANCELLED" };

    } catch (e) {
        await conn.rollback();
        throw e;
    } finally {
        conn.release();
    }
};

module.exports = {
    createBookingModel,
    getCustomerBookingsModel,
    getCustomerBookingModel,
    cancelCustomerBookingModel
};
