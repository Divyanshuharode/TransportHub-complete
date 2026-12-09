
const connection = require("../../../config/db.config");

const addVehicleModel = (data, cbfn) => {
    const query = `
        INSERT INTO vehicles (vehicle_id, transporter_id, vehicle_number, vehicle_type, capacity)
        VALUES (?, ?, ?, ?, ?)
    `;
    connection.query(query, data, cbfn);
};

const getVehicleModel = (transporter_id, cbfn) => {
    const query = `
        SELECT v.*, t.transporter_name
        FROM vehicles AS v
        JOIN transporters AS t ON v.transporter_id = t.transporter_id
        WHERE v.transporter_id = ?
    `;
    connection.query(query, [transporter_id], cbfn);
};

const vehiclesCountModel = (transporter_id, cbfn) => {
    const query = `
        SELECT
            COUNT(*) AS totalVehicles,
            COALESCE(SUM(status = 'AVAILABLE'), 0) AS activeVehicles,
            COALESCE(SUM(status = 'ON_TRIP'), 0) AS on_TripVehicles,
            COALESCE(SUM(status = 'MAINTENANCE'), 0) AS maintenanceVehicles,
            COALESCE(SUM(status = 'INACTIVE'), 0) AS inactiveVehicles
        FROM vehicles
        WHERE transporter_id = ?
    `;
    connection.query(query, [transporter_id], cbfn);
};

const updateVehicleModel = (data, cbfn) => {
    const query = `
        UPDATE vehicles
        SET vehicle_number = ?, vehicle_type = ?, capacity = ?, driver_id = ?
        WHERE vehicle_id = ? AND transporter_id = ?
    `;
    connection.query(query, data, cbfn);
};

// TRANSPORTER: UPDATE OWN VEHICLE STATUS
const updateTransporterVehicleStatusModel = (vehicle_id, transporter_id, status, cbfn) => {
    const query = `
        UPDATE vehicles
        SET status = ?
        WHERE vehicle_id = ? AND transporter_id = ?
    `;
    connection.query(query, [status, vehicle_id, transporter_id], cbfn);
};

module.exports = {
    addVehicleModel,
    getVehicleModel,
    vehiclesCountModel,
    updateVehicleModel,
    updateTransporterVehicleStatusModel
};
