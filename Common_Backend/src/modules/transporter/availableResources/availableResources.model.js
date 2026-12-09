const connection = require("../../../config/db.config");

// Available Vehicles
const getAvailableVehiclesModel = async (transporterId) => {
    const [vehicles] = await connection.promise().query(
        `SELECT vehicle_id, vehicle_number, vehicle_type, capacity
         FROM vehicles
         WHERE transporter_id = ?
         AND approval_status = 'APPROVED'
         AND status = 'AVAILABLE'
         ORDER BY created_at DESC`,
        [transporterId]
    );

    return vehicles;
};

// Available Drivers
const getAvailableDriversModel = async (transporterId) => {
    const [drivers] = await connection.promise().query(
        `SELECT driver_id, driver_name, mobile_number
         FROM drivers
         WHERE transporter_id = ?
         AND status = 'Available'
         ORDER BY created_at DESC`,
        [transporterId]
    );

    return drivers;
};

module.exports = {
    getAvailableVehiclesModel,
    getAvailableDriversModel
};  