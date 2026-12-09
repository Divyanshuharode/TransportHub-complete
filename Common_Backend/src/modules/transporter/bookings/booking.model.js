
const connection = require("../../../config/db.config");

const getTransportRequestsModel = async (transporterId) => {
    const [data] = await connection.promise().query(
        `SELECT 
            ba.assignment_id,
            b.booking_id,
            b.booking_number,
            b.pickup_location,
            b.drop_location,
            b.total_amount,
            b.status AS booking_status,
            c.customer_id,
            ba.status AS assignment_status,
            ba.created_at
        FROM booking_assignment ba
        JOIN bookings b ON ba.booking_id = b.booking_id
        JOIN customers c ON b.customer_id = c.customer_id
        WHERE ba.transporter_id = ?
        AND ba.status = 'ASSIGNED'
        AND b.status = 'ASSIGNED'
        ORDER BY ba.created_at DESC`,
        [transporterId]
    );

    return data;
};


const updateBookingRequestModel = async (data) => {
    const conn = await connection.promise().getConnection();

    try {
        await conn.beginTransaction();

        const [booking] = await conn.query(
            `SELECT booking_id
            FROM booking_assignment
            WHERE assignment_id = ?
            AND transporter_id = ?
            AND status = 'ASSIGNED'
            FOR UPDATE`,
            [data.assignment_id, data.transporter_id]
        );

        if (booking.length === 0) {
            throw new Error("Booking request not found or already processed");
        }

        await conn.query(
            `UPDATE booking_assignment
            SET status = ?
            WHERE assignment_id = ?`,
            [data.status, data.assignment_id]
        );

        if (data.status === "ACCEPTED") {
            await conn.query(
                `UPDATE bookings SET status = 'ACCEPTED' WHERE booking_id = ?`,
                [booking[0].booking_id]
            );
        }

        const [customerRows] = await conn.query(
            `SELECT b.customer_id, b.booking_number FROM bookings b WHERE b.booking_id = ? LIMIT 1`,
            [booking[0].booking_id]
        );
        if (customerRows.length) {
            await conn.query(
                `INSERT INTO customer_notifications
                 (notification_id, customer_id, booking_id, title, message)
                 VALUES (?, ?, ?, ?, ?)`,
                [require("../../../utility/uuid")(), customerRows[0].customer_id, booking[0].booking_id,
                 data.status === "ACCEPTED" ? "Booking accepted" : "Transporter declined request",
                 data.status === "ACCEPTED"
                    ? `Your booking ${customerRows[0].booking_number} has been accepted by the transporter.`
                    : `The assigned transporter declined booking ${customerRows[0].booking_number}. Our team will reassign it.`]
            );
        }

        await conn.commit();

        return {
            assignment_id: data.assignment_id,
            status: data.status
        };

    } catch (error) {
        await conn.rollback();
        throw error;
    } finally {
        conn.release();
    }
};



const getMyBookingsModel = async (transporterId) => {
    const [data] = await connection.promise().query(
        `SELECT
            ba.assignment_id,
            ba.status AS assignment_status,
            ba.created_at AS assigned_at,

            b.booking_id,
            b.booking_number,
            b.pickup_location,
            b.drop_location,
            b.total_amount,
            b.status AS booking_status,
            b.created_at,

            c.customer_name,
            c.email,
            c.mobile_number,

            cp.full_name,
            cp.address,
            cp.city,
            cp.state,
            cp.pincode,

            v.vehicle_number,
            v.vehicle_type,
            v.capacity,

            d.driver_name,
            d.mobile_number AS driver_mobile

        FROM booking_assignment ba
        JOIN bookings b ON ba.booking_id = b.booking_id
        JOIN customers c ON b.customer_id = c.customer_id
        LEFT JOIN customer_profile cp ON c.customer_id = cp.customer_id
        LEFT JOIN vehicles v ON b.vehicle_id = v.vehicle_id
        LEFT JOIN drivers d ON b.driver_id = d.driver_id

        WHERE ba.transporter_id = ?
        AND ba.status = 'ACCEPTED'
        ORDER BY ba.created_at DESC`,
        [transporterId]
    );

    return data;
};

const assignVehicleDriverModel = async (data) => {
    const conn = await connection.promise().getConnection();

    try {
        await conn.beginTransaction();

        const [booking] = await conn.query(
            `SELECT b.booking_id, b.vehicle_id, b.driver_id
            FROM bookings b
            JOIN booking_assignment ba ON b.booking_id = ba.booking_id
            WHERE b.booking_id = ?
            AND ba.transporter_id = ?
            AND ba.status = 'ACCEPTED'
            AND b.status = 'ACCEPTED'
            FOR UPDATE`,
            [data.booking_id, data.transporter_id]
        );

        if (booking.length === 0) {
            throw new Error("Accepted booking not found");
        }

        if (booking[0].vehicle_id || booking[0].driver_id) {
            throw new Error("Vehicle and driver already assigned");
        }

        const [vehicle] = await conn.query(
            `SELECT vehicle_id
            FROM vehicles
            WHERE vehicle_id = ?
            AND transporter_id = ?
            AND approval_status = 'APPROVED'
            AND status = 'AVAILABLE'
            FOR UPDATE`,
            [data.vehicle_id, data.transporter_id]
        );

        if (vehicle.length === 0) {
            throw new Error("Vehicle not available or not approved");
        }

        const [driver] = await conn.query(
            `SELECT driver_id
            FROM drivers
            WHERE driver_id = ?
            AND transporter_id = ?
            AND status = 'Available'
            FOR UPDATE`,
            [data.driver_id, data.transporter_id]
        );

        if (driver.length === 0) {
            throw new Error("Driver not available");
        }

        await conn.query(
            `UPDATE bookings
            SET vehicle_id = ?, driver_id = ?
            WHERE booking_id = ?`,
            [data.vehicle_id, data.driver_id, data.booking_id]
        );

        await conn.query(
            `UPDATE vehicles
            SET status = 'ON_TRIP'
            WHERE vehicle_id = ?`,
            [data.vehicle_id]
        );

        await conn.query(
            `UPDATE drivers
            SET status = 'On Trip'
            WHERE driver_id = ?`,
            [data.driver_id]
        );

        await conn.commit();

        return {
            booking_id: data.booking_id,
            vehicle_id: data.vehicle_id,
            driver_id: data.driver_id
        };

    } catch (error) {
        await conn.rollback();
        throw error;
    } finally {
        conn.release();
    }
};


const updateBookingStatusModel = async (data) => {
    const conn = await connection.promise().getConnection();

    try {
        await conn.beginTransaction();

        const [booking] = await conn.query(
            `SELECT b.booking_id, b.status, b.vehicle_id, b.driver_id
            FROM bookings b
            JOIN booking_assignment ba ON b.booking_id = ba.booking_id
            WHERE b.booking_id = ?
            AND ba.transporter_id = ?
            AND ba.status = 'ACCEPTED'
            FOR UPDATE`,
            [data.booking_id, data.transporter_id]
        );

        if (booking.length === 0) {
            throw new Error("Booking not found");
        }

        const currentStatus = booking[0].status;
        const newStatus = data.status;

        if (
            (currentStatus === "ACCEPTED" && !["IN_TRANSIT", "CANCELLED"].includes(newStatus)) ||
            (currentStatus === "IN_TRANSIT" && !["DELIVERED", "CANCELLED"].includes(newStatus))
        ) {
            throw new Error("Invalid booking status transition");
        }

        if (newStatus === "IN_TRANSIT" && (!booking[0].vehicle_id || !booking[0].driver_id)) {
            throw new Error("Please assign vehicle and driver first");
        }

        await conn.query(
            `UPDATE bookings
            SET status = ?
            WHERE booking_id = ?`,
            [newStatus, data.booking_id]
        );

        const [customerRows] = await conn.query(
            `SELECT customer_id, booking_number FROM bookings WHERE booking_id = ? LIMIT 1`,
            [data.booking_id]
        );
        if (customerRows.length) {
            const title = newStatus === "IN_TRANSIT" ? "Shipment is in transit" : newStatus === "DELIVERED" ? "Shipment delivered" : "Booking cancelled";
            const message = `Booking ${customerRows[0].booking_number} status updated to ${newStatus.replace("_", " ").toLowerCase()}.`;
            await conn.query(
                `INSERT INTO customer_notifications
                 (notification_id, customer_id, booking_id, title, message)
                 VALUES (?, ?, ?, ?, ?)`,
                [require("../../../utility/uuid")(), customerRows[0].customer_id, data.booking_id, title, message]
            );
        }

        if (["DELIVERED", "CANCELLED"].includes(newStatus)) {

            if (booking[0].vehicle_id) {
                await conn.query(
                    `UPDATE vehicles
                    SET status = 'AVAILABLE'
                    WHERE vehicle_id = ?`,
                    [booking[0].vehicle_id]
                );
            }

            if (booking[0].driver_id) {
                await conn.query(
                    `UPDATE drivers
                    SET status = 'Available'
                    WHERE driver_id = ?`,
                    [booking[0].driver_id]
                );
            }
        }

        await conn.commit();

        return {
            booking_id: data.booking_id,
            status: newStatus
        };

    } catch (error) {
        await conn.rollback();
        throw error;
    } finally {
        conn.release();
    }
};


module.exports = {
    getTransportRequestsModel,
    updateBookingRequestModel,
    getMyBookingsModel,
    assignVehicleDriverModel,
    updateBookingStatusModel
};
