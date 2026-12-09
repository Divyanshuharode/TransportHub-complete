
const { addDriverModel, getDriversModel, updateDriverModel, deleteDriverModel } = require("./driver.model");
const generateUUID = require("../../../utility/uuid");

// ADD DRIVER
const addDriver = (req, res, next) => {
    const transporter_id = req.body.transporter_id;

    // if (transporter_id !== req.transporterId) {
    //     return res.status(403).send({ success: false, message: "Unauthorized transporter" });
    // }

    const data = {
        driver_id: generateUUID(),
        transporter_id,
        driver_name: req.body.driver_name,
        mobile_number: req.body.mobile_number,
        status: req.body.status || "Available"
    };

    if (!data.driver_name || !data.mobile_number) {
        return res.status(400).send({ success: false, message: "Driver name and mobile number are required" });
    }

    addDriverModel(data, (err, result) => {
        if (err) return next(err);
        res.send({ success: true, message: "Driver added successfully", data: result });
    });
};

// GET DRIVERS
const getDrivers = (req, res, next) => {
    const transporter_id = req.body.transporter_id;

    // if (transporter_id !== req.transporterId) {
    //     return res.status(403).send({ success: false, message: "Unauthorized transporter" });
    // }

    getDriversModel(transporter_id, (err, result) => {
        if (err) return next(err);
        res.send({ success: true, message: "Drivers fetched successfully", data: result });
    });
};

// UPDATE DRIVER
const updateDriver = (req, res, next) => {
    const transporter_id = req.body.transporter_id;
    const driver_id = req.params.driver_id;

    // if (transporter_id !== req.transporterId) {
    //     return res.status(403).send({ success: false, message: "Unauthorized transporter" });
    // }

    const data = {
        driver_name: req.body.driver_name,
        mobile_number: req.body.mobile_number,
        status: req.body.status
    };

    if (!data.driver_name || !data.mobile_number || !["Available", "On Trip", "Inactive"].includes(data.status)) {
        return res.status(400).send({ success: false, message: "Valid driver details are required" });
    }

    updateDriverModel(driver_id, transporter_id, data, (err, result) => {
        if (err) return next(err);
        if (result.affectedRows === 0) return res.status(404).send({ success: false, message: "Driver not found" });
        res.send({ success: true, message: "Driver updated successfully", data: result });
    });
};

// DELETE DRIVER
const deleteDriver = (req, res, next) => {
    const transporter_id = req.body.transporter_id;
    const driver_id = req.params.driver_id;

    // if (transporter_id !== req.transporterId) {
    //     return res.status(403).send({ success: false, message: "Unauthorized transporter" });
    // }

    deleteDriverModel(driver_id, transporter_id, (err, result) => {
        if (err) return next(err);
        if (result.affectedRows === 0) return res.status(404).send({ success: false, message: "Driver not found" });
        res.send({ success: true, message: "Driver deleted successfully", data: result });
    });
};

module.exports = { addDriver, getDrivers, updateDriver, deleteDriver };
