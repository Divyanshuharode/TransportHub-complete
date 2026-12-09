
const connection = require("../../../config/db.config");


const getBookingRequestsModel = async () => {
    const [data] = await connection.promise().query(
        `SELECT
            b.booking_id,
            b.booking_number,
            b.status,
            b.total_amount,
            b.pickup_location,
            b.drop_location,
            b.created_at,
            c.customer_name,
            c.mobile_number
        FROM bookings b
        JOIN customers c ON b.customer_id = c.customer_id
        WHERE b.status IN ('PENDING', 'ASSIGNED')
        AND NOT EXISTS (
            SELECT 1
            FROM booking_assignment ba
            WHERE ba.booking_id = b.booking_id
            AND ba.status IN ('ASSIGNED', 'ACCEPTED')
        )
        ORDER BY b.created_at DESC`
    );

    return data;
};


const getActiveTransportersModel = async () => {
    const [data] = await connection.promise().query(
        `SELECT
            transporter_id,
            transporter_name,
            mobile_number
        FROM transporters t
       WHERE t.account_status = 'ACTIVE'
       AND t.profile_status = 'APPROVED'`
    );

    return data;
};


const assignTransporterModel = async (data) => {
    const conn = await connection.promise().getConnection();

    try {
        await conn.beginTransaction();

        const [booking] = await conn.query(
            `SELECT booking_id, status
            FROM bookings
            WHERE booking_id = ?
            AND status IN ('PENDING', 'ASSIGNED')
            FOR UPDATE`,
            [data.booking_id]
        );

        if (booking.length === 0) {
            throw new Error("Booking not available for assignment");
        }

        const [activeAssignment] = await conn.query(
            `SELECT assignment_id
            FROM booking_assignment
            WHERE booking_id = ?
            AND status IN ('ASSIGNED', 'ACCEPTED')
            FOR UPDATE`,
            [data.booking_id]
        );

        if (activeAssignment.length > 0) {
            throw new Error("Booking already assigned to a transporter");
        }

        const [transporter] = await conn.query(
            `SELECT transporter_id
                FROM transporters
                WHERE transporter_id = ?
                AND account_status = 'ACTIVE'
                AND profile_status = 'APPROVED'
            FOR UPDATE`,
            [data.transporter_id]
        );

        if (transporter.length === 0) {
            throw new Error("Transporter is not active or profile is not approved");
        }

        await conn.query(
            `INSERT INTO booking_assignment
            (assignment_id, booking_id, transporter_id)
            VALUES (?, ?, ?)`,
            [
                data.assignment_id,
                data.booking_id,
                data.transporter_id
            ]
        );

        await conn.query(
            `UPDATE bookings
            SET status = 'ASSIGNED', total_amount = ?
            WHERE booking_id = ?`,
            [data.total_amount, data.booking_id]
        );

        const [customerRows] = await conn.query(
            `SELECT b.customer_id, b.booking_number FROM bookings b WHERE b.booking_id = ? LIMIT 1`,
            [data.booking_id]
        );
        if (customerRows.length) {
            const { customer_id, booking_number } = customerRows[0];
            await conn.query(
                `INSERT INTO customer_notifications
                 (notification_id, customer_id, booking_id, title, message)
                 VALUES (?, ?, ?, 'Transporter assigned', ?)`,
                [require("../../../utility/uuid")(), customer_id, data.booking_id,
                 `A transporter has been assigned to booking ${booking_number}.`]
            );
        }

        await conn.commit();

        return {
            assignment_id: data.assignment_id,
            booking_id: data.booking_id,
            transporter_id: data.transporter_id
        };

    } catch (error) {
        await conn.rollback();
        throw error;
    } finally {
        conn.release();
    }
};


const getBookingHistoryModel = async () => {
    const [data] = await connection.promise().query(
        `SELECT
            b.booking_id,
            b.booking_number,
            b.status AS booking_status,
            b.total_amount,
            b.pickup_location,
            b.drop_location,
            b.created_at AS booking_date,

            c.customer_name,
            c.mobile_number AS customer_mobile,

            ba.assignment_id,
            ba.status AS assignment_status,
            ba.created_at AS assignment_date,

            t.transporter_id,
            t.transporter_name,
            t.mobile_number AS transporter_mobile,

            v.vehicle_number,
            v.vehicle_type,

            d.driver_name,
            d.mobile_number AS driver_mobile

        FROM bookings b
        JOIN customers c ON b.customer_id = c.customer_id
        LEFT JOIN booking_assignment ba ON b.booking_id = ba.booking_id
        LEFT JOIN transporters t ON ba.transporter_id = t.transporter_id
        LEFT JOIN vehicles v ON b.vehicle_id = v.vehicle_id
        LEFT JOIN drivers d ON b.driver_id = d.driver_id
        ORDER BY b.created_at DESC, ba.created_at DESC`
    );

    return data;
};


module.exports = {
    getBookingRequestsModel,
    getActiveTransportersModel,
    assignTransporterModel,
    getBookingHistoryModel
};
