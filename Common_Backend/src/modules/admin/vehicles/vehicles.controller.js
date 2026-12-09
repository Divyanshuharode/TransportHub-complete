
const {
    getVehiclesModel,
    getVehicleByIdModel,
    addVehicleModel,
    updateVehicleModel,
    deleteVehicleModel,
    updateVehicleStatusModel,
    updateVehicleApprovalModel
} = require("./vehicles.model");

const generateUUID = require("../../../utility/uuid");

// GET ALL VEHICLES
const getVehicles = (req, res) => {
    try {
        getVehiclesModel((err, result) => {
            if (err) return res.status(500).json({ success: false, message: "Failed to fetch vehicles", error: err });

            return res.status(200).json({ success: true, data: result });
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// GET SINGLE VEHICLE
const getVehicleById = (req, res) => {
    try {
        const { vehicle_id } = req.params;

        getVehicleByIdModel(vehicle_id, (err, result) => {
            if (err) return res.status(500).json({ success: false, message: "Failed to fetch vehicle", error: err });

            if (result.length === 0) return res.status(404).json({ success: false, message: "Vehicle not found" });

            return res.status(200).json({ success: true, data: result[0] });
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// ADD VEHICLE
const addVehicle = (req, res) => {
    try {
        const vehicle_id = generateUUID();
        const { transporter_id, vehicle_number, vehicle_type, capacity, status, approval_status, driver_id } = req.body;

        const data = [
            vehicle_id,
            transporter_id,
            vehicle_number,
            vehicle_type,
            capacity,
            status || "AVAILABLE",
            approval_status || "PENDING",
            driver_id || null
        ];

        addVehicleModel(data, (err, result) => {
            if (err) return res.status(500).json({ success: false, message: "Failed to add vehicle", error: err });

            return res.status(201).json({ success: true, message: "Vehicle added successfully", data: result });
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// UPDATE VEHICLE
const updateVehicle = (req, res) => {
    try {
        const { vehicle_id } = req.params;
        const { transporter_id, vehicle_number, vehicle_type, capacity, status, approval_status, driver_id } = req.body;

        const data = [
            transporter_id,
            vehicle_number,
            vehicle_type,
            capacity,
            status,
            approval_status,
            driver_id || null,
            vehicle_id
        ];

        updateVehicleModel(data, (err, result) => {
            if (err) return res.status(500).json({ success: false, message: "Failed to update vehicle", error: err });

            if (result.affectedRows === 0) return res.status(404).json({ success: false, message: "Vehicle not found" });

            return res.status(200).json({ success: true, message: "Vehicle updated successfully" });
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// DELETE VEHICLE
const deleteVehicle = (req, res) => {
    try {
        const { vehicle_id } = req.params;

        deleteVehicleModel(vehicle_id, (err, result) => {
            if (err) return res.status(500).json({ success: false, message: "Failed to delete vehicle", error: err });

            if (result.affectedRows === 0) return res.status(404).json({ success: false, message: "Vehicle not found" });

            return res.status(200).json({ success: true, message: "Vehicle deleted successfully" });
        });
    } catch (error) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

// ADMIN: UPDATE VEHICLE STATUS
const updateVehicleStatus = (req, res, next) => {
    const { vehicle_id } = req.params;
    const { status } = req.body;
    const allowedStatus = ["AVAILABLE", "ON_TRIP", "MAINTENANCE", "INACTIVE"];

    if (!allowedStatus.includes(status)) {
        return res.status(400).json({ success: false, message: "Invalid vehicle status" });
    }

    updateVehicleStatusModel(vehicle_id, status, (err, result) => {
        if (err) return next(err);

        if (result.affectedRows === 0) return res.status(404).json({ success: false, message: "Vehicle not found" });

        return res.status(200).json({ success: true, message: "Vehicle status updated successfully" });
    });
};

// ADMIN: APPROVE / REJECT VEHICLE
const updateVehicleApproval = (req, res, next) => {
    const { vehicle_id } = req.params;
    const { approval_status } = req.body;
    const allowedStatus = ["PENDING", "APPROVED", "REJECTED"];

    if (!allowedStatus.includes(approval_status)) {
        return res.status(400).json({ success: false, message: "Invalid approval status" });
    }

    updateVehicleApprovalModel(vehicle_id, approval_status, (err, result) => {
        if (err) return next(err);

        if (result.affectedRows === 0) return res.status(404).json({ success: false, message: "Vehicle not found" });

        return res.status(200).json({ success: true, message: `Vehicle ${approval_status.toLowerCase()} successfully` });
    });
};

module.exports = {
    getVehicles,
    getVehicleById,
    addVehicle,
    updateVehicle,
    deleteVehicle,
    updateVehicleStatus,
    updateVehicleApproval
};
