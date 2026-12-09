
const express = require("express");

const upload = require("../../../config/multer.config");

const {
    saveProfileDeteal,
    getProfileDeteal,
    getTransporterProfileStatus,
    updateProfile
} = require("./profile.controller");

const { transporterAuthMiddleware } = require("../../../middleware/transporterAuthMiddleware");

const transProfileRoutes = express.Router();

transProfileRoutes.post(
    "/api/saveprofile",
    transporterAuthMiddleware,
    upload.fields([
        { name: "profile_image", maxCount: 1 },
        { name: "aadhar_image", maxCount: 1 },
        { name: "pancard_image", maxCount: 1 }
    ]),
    saveProfileDeteal
);

transProfileRoutes.get("/api/getprofile", transporterAuthMiddleware, getProfileDeteal);

transProfileRoutes.get("/api/transporter/profile-status", transporterAuthMiddleware, getTransporterProfileStatus);

transProfileRoutes.put(
    "/api/updateprofile",
    transporterAuthMiddleware,
    upload.fields([
        { name: "profile_image", maxCount: 1 },
        { name: "aadhar_image", maxCount: 1 },
        { name: "pancard_image", maxCount: 1 }
    ]),
    updateProfile
);

module.exports = transProfileRoutes;
