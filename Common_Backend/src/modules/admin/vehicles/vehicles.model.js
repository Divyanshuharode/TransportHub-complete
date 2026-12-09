
const connection = require("../../../config/db.config");

// GET ALL VEHICLES
const getVehiclesModel = (cbfn) => {
    const query = `
        SELECT vehicles.*, transporters.transporter_name, transporters.email, transporters.mobile_number
        FROM vehicles
        LEFT JOIN transporters ON vehicles.transporter_id = transporters.transporter_id
        ORDER BY vehicles.created_at DESC
    `;
    connection.query(query, cbfn);
};

// GET SINGLE VEHICLE
const getVehicleByIdModel = (vehicle_id, cbfn) => {
    const query = `
        SELECT vehicles.*, transporters.transporter_name, transporters.email, transporters.mobile_number
        FROM vehicles
        LEFT JOIN transporters ON vehicles.transporter_id = transporters.transporter_id
        WHERE vehicles.vehicle_id = ?
    `;
    connection.query(query, [vehicle_id], cbfn);
};

// ADD VEHICLE
const addVehicleModel = (data, cbfn) => {
    const query = `
        INSERT INTO vehicles (vehicle_id, transporter_id, vehicle_number, vehicle_type, capacity, status, approval_status, driver_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    connection.query(query, data, cbfn);
};

// UPDATE VEHICLE
const updateVehicleModel = (data, cbfn) => {
    const query = `
        UPDATE vehicles
        SET transporter_id = ?, vehicle_number = ?, vehicle_type = ?, capacity = ?, status = ?, approval_status = ?, driver_id = ?
        WHERE vehicle_id = ?
    `;
    connection.query(query, data, cbfn);
};

// DELETE VEHICLE
const deleteVehicleModel = (vehicle_id, cbfn) => {
    const query = `DELETE FROM vehicles WHERE vehicle_id = ?`;
    connection.query(query, [vehicle_id], cbfn);
};

// ADMIN: UPDATE VEHICLE STATUS
const updateVehicleStatusModel = (vehicle_id, status, cbfn) => {
    const query = `UPDATE vehicles SET status = ? WHERE vehicle_id = ?`;
    connection.query(query, [status, vehicle_id], cbfn);
};

// ADMIN: APPROVE / REJECT VEHICLE
const updateVehicleApprovalModel = (vehicle_id, approval_status, cbfn) => {
    const query = `UPDATE vehicles SET approval_status = ? WHERE vehicle_id = ?`;
    connection.query(query, [approval_status, vehicle_id], cbfn);
};

module.exports = {
    getVehiclesModel,
    getVehicleByIdModel,
    addVehicleModel,
    updateVehicleModel,
    deleteVehicleModel,
    updateVehicleStatusModel,
    updateVehicleApprovalModel
};
