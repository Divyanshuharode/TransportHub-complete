
const connection = require("../../../config/db.config");

const getDashboardStatsModel = (cbfn) => {
    const query = `
        SELECT
            (SELECT COUNT(*) FROM transporters) AS totalTransporters,
            (SELECT COUNT(*) FROM customers) AS totalCustomers,
            (SELECT COUNT(*) FROM bookings) AS totalBookings,
            (SELECT COALESCE(SUM(total_amount), 0) FROM bookings) AS totalRevenue
    `;

    connection.query(query, cbfn);
};


const getRecentBookingsModel = async () => {
    const [data] = await connection.promise().query(
        `SELECT
            b.booking_id,
            b.booking_number,
            b.status AS booking_status,
            b.total_amount,
            b.pickup_location,
            b.drop_location,
            b.created_at,

            c.customer_name,
            c.mobile_number AS customer_mobile

        FROM bookings b
        JOIN customers c ON b.customer_id = c.customer_id
        ORDER BY b.created_at DESC
        LIMIT 5`
    );

    return data;
};

module.exports = { getDashboardStatsModel, getRecentBookingsModel };
