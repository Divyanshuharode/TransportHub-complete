const {
    uploadFile
} = require("../../../utility/cloudinaryUpload");

const cloudinary = require("../../../config/cloudinary.config");

const {
    getCustomerProfileModel,
    updateCustomerProfileImageModel
} = require("./customerProfile.model");


const getCustomerProfile = async (req, res) => {
    try {

        const customerId = req.customerId;

        const result = await getCustomerProfileModel(customerId);

        if (!result) {
            return res.status(404).json({
                success: false,
                message: "Customer profile not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: result
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const uploadCustomerProfileImage = async (req, res) => {

    let uploadedImage;

    try {

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please select a profile image"
            });
        }

        const customerId = req.customerId;

        uploadedImage = await uploadFile(
            req.file,
            "TransportHub/Customer/Profile"
        );

        const oldImage = await updateCustomerProfileImageModel(
            customerId,
            uploadedImage.secure_url,
            uploadedImage.public_id
        );

        if (oldImage?.profile_image_public_id) {
            try {
                await cloudinary.uploader.destroy(
                    oldImage.profile_image_public_id
                );
            } catch (error) {
                console.log("Old profile image deletion failed:", error.message);
            }
        }

        return res.status(200).json({
            success: true,
            message: "Profile image uploaded successfully",
            profile_image: uploadedImage.secure_url
        });

    } catch (error) {

        if (uploadedImage?.public_id) {
            await cloudinary.uploader.destroy(uploadedImage.public_id);
        }

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    getCustomerProfile,
    uploadCustomerProfileImage
};