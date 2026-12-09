const express = require("express");
const multer = require("multer");

const router = express.Router();

const {
    uploadCustomerProfileImage,
    getCustomerProfile
} = require("./customerProfile.controller");

const customerAuthMiddleware = require("../../../middleware/customerAuthMiddleware");

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 2 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Only image files are allowed"));
        }
    }
});

router.get("api/customer/profile", customerAuthMiddleware, getCustomerProfile);

router.put(
    "/api/customer/profile/image",
    customerAuthMiddleware,
    upload.single("profile_image"),
    uploadCustomerProfileImage
);

module.exports = router;