
const { getDashboardStatsModel, getRecentBookingsModel } = require("./dashboard.model");

const getDashboardStats = (req, res, next) => {
    getDashboardStatsModel((err, result) => {
        if (err) return next(err);

        res.status(200).json({
            success: true,
            message: "Dashboard stats fetched successfully",
            data: result[0]
        });
    });
};

const getRecentBookings = async (req, res, next) => {
    try {
        const data = await getRecentBookingsModel();

        return res.status(200).json({
            success: true,
            message: "Recent bookings fetched successfully",
            data
        });
    } catch (error) {
        next(error);
    }
};

module.exports = { getDashboardStats, getRecentBookings };
