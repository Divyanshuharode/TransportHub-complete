
const connection = require("../../../config/db.config");

const addDriverModel = (data, cbfn) => {
    const query = "INSERT INTO drivers (driver_id, transporter_id, driver_name, mobile_number, status) VALUES (?, ?, ?, ?, ?)";
    connection.query(query, [data.driver_id, data.transporter_id, data.driver_name, data.mobile_number, data.status], cbfn);
};

const getDriversModel = (transporter_id, cbfn) => {
    const query = "SELECT * FROM drivers WHERE transporter_id = ?";
    connection.query(query, [transporter_id], cbfn);
};

const updateDriverModel = (driver_id, transporter_id, data, cbfn) => {
    const query = "UPDATE drivers SET driver_name = ?, mobile_number = ?, status = ? WHERE driver_id = ? AND transporter_id = ?";
    connection.query(query, [data.driver_name, data.mobile_number, data.status, driver_id, transporter_id], cbfn);
};

const deleteDriverModel = (driver_id, transporter_id, cbfn) => {
    const query = "DELETE FROM drivers WHERE driver_id = ? AND transporter_id = ?";
    connection.query(query, [driver_id, transporter_id], cbfn);
};

module.exports = { addDriverModel, getDriversModel, updateDriverModel, deleteDriverModel };
