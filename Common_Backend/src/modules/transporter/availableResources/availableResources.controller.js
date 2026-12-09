const {
    getAvailableVehiclesModel,
    getAvailableDriversModel
} = require("./availableResources.model");

// Get Available Vehicles
const getAvailableVehicles = async (req, res, next) => {
    try {
        const data = await getAvailableVehiclesModel(req.transporterId);

        return res.status(200).json({
            success: true,
            message: "Available vehicles fetched successfully",
            data
        });
    } catch (error) {
        next(error);
    }
};

// Get Available Drivers
const getAvailableDrivers = async (req, res, next) => {
    try {
        const data = await getAvailableDriversModel(req.transporterId);

        return res.status(200).json({
            success: true,
            message: "Available drivers fetched successfully",
            data
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAvailableVehicles,
    getAvailableDrivers
};