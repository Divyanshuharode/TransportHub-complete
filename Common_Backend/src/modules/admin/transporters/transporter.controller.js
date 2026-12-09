
const argon2 = require("argon2");
const generateUUID = require("../../../utility/uuid");
const sendEmail = require("../../../utility/sendEmail");
const { getPrivateUrl } = require("../../../utility/cloudinaryUpload");

const {
    addTransporterModel,
    allTransportersModel,
    transporterStatsModel,
    updateTransporterModel,
    updateTransporterStatusModel,
    approveProfileModel,
    rejectProfileModel,
    getTransporterProfileDetailsModel
} = require("./transporter.model");


// Add Transporter
const addTransporter = async (req, res, next) => {

    try {

        const transporter_id = generateUUID();

        const data = [
            transporter_id,
            req.body.transporter_name,
            req.body.email,
            req.body.mobile_number,
            await argon2.hash(req.body.password),
            "ACTIVE"
        ];

        addTransporterModel(data, (err) => {

            if (err) return next(err);

            sendEmail(
                req.body.email,
                "Welcome to TransportHub",
                `<h2>Welcome ${req.body.transporter_name}!</h2>
                 <p>Your account has been created successfully.</p>`
            ).catch(err => console.log(err.message));

            res.status(201).json({
                success: true,
                message: "Transporter added successfully",
                data: { transporter_id }
            });

        });

    } catch (err) {
        next(err);
    }
};


// All Transporters
const allTransporters = (req, res, next) => {

    allTransportersModel((err, data) => {
        if (err) return next(err);

        res.status(200).json({ success: true, data });
    });

};


// Transporter Stats
const transporterStats = (req, res, next) => {

    transporterStatsModel((err, data) => {
        if (err) return next(err);

        res.status(200).json({
            success: true,
            data: data[0]
        });
    });

};


// Update Transporter
const updateTransporter = (req, res, next) => {

    const data = [
        req.body.transporter_name,
        req.body.email,
        req.body.mobile_number,
        req.params.transporter_id
    ];

    updateTransporterModel(data, (err, result) => {
        if (err) return next(err);

        if (!result.affectedRows) {
            return res.status(404).json({
                success: false,
                message: "Transporter not found or no changes made"
            });
        }

        res.status(200).json({
            success: true,
            message: "Transporter updated successfully"
        });
    });

};


// Update Status
const updateTransporterStatus = (req, res, next) => {

    updateTransporterStatusModel(
        [req.body.account_status, req.params.transporter_id],
        (err, result) => {

            if (err) return next(err);

            if (!result.affectedRows) {
                return res.status(404).json({
                    success: false,
                    message: "Transporter not found or no changes made"
                });
            }

            res.status(200).json({
                success: true,
                message: "Transporter status updated successfully"
            });
        }
    );

};


// Approve Profile
const approveProfile = (req, res, next) => {

    approveProfileModel(req.params.transporter_id, (err, result) => {

        if (err) return next(err);

        if (!result.affectedRows) {
            return res.status(409).json({
                success: false,
                message: "Transporter not found or profile is not pending"
            });
        }

        res.status(200).json({
            success: true,
            message: "Profile approved successfully"
        });

    });

};


// Reject Profile
const rejectProfile = (req, res, next) => {

    const { profile_rejection_reason } = req.body;

    if (!profile_rejection_reason || !profile_rejection_reason.trim()) {
        return res.status(400).json({
            success: false,
            message: "Rejection reason is required"
        });
    }

    rejectProfileModel(
        [profile_rejection_reason.trim(), req.params.transporter_id],
        (err, result) => {

            if (err) return next(err);

            if (!result.affectedRows) {
                return res.status(409).json({
                    success: false,
                    message: "Transporter not found or profile is not pending"
                });
            }

            res.status(200).json({
                success: true,
                message: "Profile rejected successfully"
            });

        }
    );

};


// Get Complete Transporter Profile
const getTransporterProfileDetails = (req, res, next) => {

    getTransporterProfileDetailsModel(req.params.transporter_id, (err, result) => {

        if (err) return next(err);

        if (!result.length) {
            return res.status(404).json({
                success: false,
                message: "Transporter profile not found"
            });
        }

        try {

            const data = result[0];

            const aadharUrl = getPrivateUrl(
                data.aadhar_image_public_id,
                data.aadhar_image
            );

            const panUrl = getPrivateUrl(
                data.pancard_image_public_id,
                data.pancard_image
            );

            return res.status(200).json({
                success: true,
                message: "Transporter profile fetched successfully",
                data: {
                    ...data,
                    aadhar_image: aadharUrl,
                    pancard_image: panUrl
                }
            });

        } catch (error) {
            return next(error);
        }

    });

};


module.exports = {
    addTransporter,
    allTransporters,
    transporterStats,
    updateTransporter,
    updateTransporterStatus,
    approveProfile,
    rejectProfile,
    getTransporterProfileDetails
};
