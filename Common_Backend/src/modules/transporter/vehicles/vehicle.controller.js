
const generateUUID = require("../../../utility/uuid");

const {
    addVehicleModel,
    getVehicleModel,
    vehiclesCountModel,
    updateVehicleModel,
    updateTransporterVehicleStatusModel
} = require("./vehicle.model");

const addVehicle = (req, res, next) => {
    try {
        const vehicle_id = generateUUID();
        const transporter_id = req.transporterId;
        const { vehicle_number, vehicle_type, capacity } = req.body;

        if (!transporter_id) {
            return res.status(401).json({ success: false, message: "Transporter authentication required" });
        }

        const data = [vehicle_id, transporter_id, vehicle_number, vehicle_type, capacity ?? null];

        addVehicleModel(data, (err, result) => {
            if (err) return next(err);

            return res.status(201).json({
                success: true,
                message: "Vehicle added successfully. Waiting for approval.",
                data: { vehicle_id, approval_status: "PENDING" }
            });
        });

    } catch (error) {
        next(error);
    }
};

const getVehicles = (req, res, next) => {
    const transporter_id = req.transporterId;

    if (!transporter_id) {
        return res.status(401).json({ success: false, message: "Transporter authentication required" });
    }

    getVehicleModel(transporter_id, (err, result) => {
        if (err) return next(err);

        return res.status(200).json({
            success: true,
            message: "Vehicles fetched successfully",
            data: result
        });
    });
};

const vehiclesCount = (req, res, next) => {
    const transporter_id = req.transporterId;

    if (!transporter_id) {
        return res.status(401).json({ success: false, message: "Transporter authentication required" });
    }

    vehiclesCountModel(transporter_id, (err, result) => {
        if (err) return next(err);

        return res.status(200).json({
            success: true,
            message: "Vehicles count fetched successfully",
            data: result[0]
        });
    });
};

const updateVehicle = (req, res, next) => {
    try {
        const { vehicle_id } = req.params;
        const transporter_id = req.transporterId;
        const { vehicle_number, vehicle_type, capacity, driver_id } = req.body;

        if (!transporter_id) {
            return res.status(401).json({ success: false, message: "Transporter authentication required" });
        }

        const data = [
            vehicle_number,
            vehicle_type,
            capacity ?? null,
            driver_id || null,
            vehicle_id,
            transporter_id
        ];

        updateVehicleModel(data, (err, result) => {
            if (err) return next(err);

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Vehicle not found or unauthorized access"
                });
            }

            return res.status(200).json({
                success: true,
                message: "Vehicle updated successfully"
            });
        });

    } catch (error) {
        next(error);
    }
};

// TRANSPORTER: UPDATE VEHICLE STATUS
const updateTransporterVehicleStatus = (req, res, next) => {
    const { vehicle_id } = req.params;
    const { status } = req.body;
    const transporter_id = req.transporterId;

    const allowedStatus = ["AVAILABLE", "MAINTENANCE", "INACTIVE"];

    if (!transporter_id) {
        return res.status(401).json({ success: false, message: "Transporter authentication required" });
    }

    if (!allowedStatus.includes(status)) {
        return res.status(400).json({ success: false, message: "Invalid vehicle status" });
    }

    updateTransporterVehicleStatusModel(vehicle_id, transporter_id, status, (err, result) => {
        if (err) return next(err);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Vehicle not found or unauthorized access"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Vehicle status updated successfully"
        });
    });
};

module.exports = {
    addVehicle,
    getVehicles,
    vehiclesCount,
    updateVehicle,
    updateTransporterVehicleStatus
};
