
const generateUUID = require("../../../utility/uuid");
const { uploadFile } = require("../../../utility/cloudinaryUpload");
const cloudinary = require("../../../config/cloudinary.config");

const {
    saveProfileDetealModel,
    checkProfileExistModel,
    getProfileDetealModel,
    getTransporterProfileStatusModel,
    updateProfileModel
} = require("./profile.model");


const saveProfileDeteal = async (req, res) => {

    const uploadedFiles = [];

    try {
        const transporterId = req.transporterId;

        const profileExist = await checkProfileExistModel(transporterId);

        if (profileExist) {
            return res.status(409).json({
                success: false,
                message: "Profile already submitted",
                data: null
            });
        }

        const profileFile = req.files?.profile_image?.[0];
        const aadharFile = req.files?.aadhar_image?.[0];
        const pancardFile = req.files?.pancard_image?.[0];

        if (!profileFile || !aadharFile || !pancardFile) {
            return res.status(400).json({
                success: false,
                message: "All documents are required",
                data: null
            });
        }

        const folder = `Transporters/${req.body.owner_name}_${transporterId}`;

        const profile = await uploadFile(profileFile, `${folder}/profile_image`);
        uploadedFiles.push(profile);

        const aadhar = await uploadFile(aadharFile, `${folder}/aadhar`, true);
        uploadedFiles.push(aadhar);

        const pancard = await uploadFile(pancardFile, `${folder}/pan_card`, true);
        uploadedFiles.push(pancard);

        const data = {
            profile: {
                profile_id: generateUUID(),
                transporter_id: transporterId,
                company_name: req.body.company_name,
                owner_name: req.body.owner_name,
                profile_image: profile.secure_url,
                profile_image_public_id: profile.public_id,
                aadhar_image: aadhar.secure_url,
                aadhar_image_public_id: aadhar.public_id,
                pancard_image: pancard.secure_url,
                pancard_image_public_id: pancard.public_id,
                address: req.body.address,
                landmark: req.body.landmark,
                city: req.body.city,
                state: req.body.state,
                pincode: req.body.pincode
            }
        };

        await saveProfileDetealModel(data);

        return res.status(201).json({
            success: true,
            message: "Profile submitted for approval successfully",
            data: {
                profile_id: data.profile.profile_id,
                profile_status: "PENDING"
            }
        });

    } catch (error) {

        for (const file of uploadedFiles) {
            try {
                await cloudinary.uploader.destroy(file.public_id, {
                    resource_type: file.resource_type,
                    type: file.type
                });
            } catch (err) {
                console.log("Cloudinary delete error:", err.message);
            }
        }

        console.log("Profile Error:", error.message);

        return res.status(500).json({
            success: false,
            message: error.message,
            data: null
        });
    }
};


const getProfileDeteal = async (req, res) => {

    try {
        const result = await getProfileDetealModel(req.transporterId);

        if (!result) {
            return res.status(404).json({
                success: false,
                message: "Profile not found",
                data: null
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            data: result
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: error.message,
            data: null
        });
    }
};


const getTransporterProfileStatus = async (req, res) => {

    try {
        const result = await getTransporterProfileStatusModel(req.transporterId);

        if (!result) {
            return res.status(404).json({
                success: false,
                message: "Transporter not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: result
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


const updateProfile = async (req, res) => {

    const uploadedFiles = [];
    const oldFiles = [];

    try {
        const transporterId = req.transporterId;
        const oldData = await getProfileDetealModel(transporterId);

        if (!oldData) {
            return res.status(404).json({
                success: false,
                message: "Profile not found"
            });
        }

        const folder = `Transporters/${oldData.owner_name}_${transporterId}`;

        const profileFile = req.files?.profile_image?.[0];
        const aadharFile = req.files?.aadhar_image?.[0];
        const pancardFile = req.files?.pancard_image?.[0];

        let profileImage = oldData.profile_image;
        let profilePublicId = oldData.profile_image_public_id;
        let aadharImage = oldData.aadhar_image;
        let aadharPublicId = oldData.aadhar_image_public_id;
        let pancardImage = oldData.pancard_image;
        let pancardPublicId = oldData.pancard_image_public_id;

        if (profileFile) {
            const result = await uploadFile(profileFile, `${folder}/profile_image`);
            uploadedFiles.push(result);
            profileImage = result.secure_url;
            profilePublicId = result.public_id;
            oldFiles.push({
                public_id: oldData.profile_image_public_id,
                resource_type: "image",
                type: "upload"
            });
        }

        if (aadharFile) {
            const result = await uploadFile(aadharFile, `${folder}/aadhar`, true);
            uploadedFiles.push(result);
            aadharImage = result.secure_url;
            aadharPublicId = result.public_id;
            oldFiles.push({
                public_id: oldData.aadhar_image_public_id,
                resource_type: "image",
                type: "authenticated"
            });
        }

        if (pancardFile) {
            const result = await uploadFile(pancardFile, `${folder}/pan_card`, true);
            uploadedFiles.push(result);
            pancardImage = result.secure_url;
            pancardPublicId = result.public_id;
            oldFiles.push({
                public_id: oldData.pancard_image_public_id,
                resource_type: "image",
                type: "authenticated"
            });
        }

        const data = {
            company_name: req.body.company_name ?? oldData.company_name,
            owner_name: req.body.owner_name ?? oldData.owner_name,
            profile_image: profileImage,
            profile_image_public_id: profilePublicId,
            aadhar_image: aadharImage,
            aadhar_image_public_id: aadharPublicId,
            pancard_image: pancardImage,
            pancard_image_public_id: pancardPublicId,
            address: req.body.address ?? oldData.address,
            landmark: req.body.landmark ?? oldData.landmark,
            city: req.body.city ?? oldData.city,
            state: req.body.state ?? oldData.state,
            pincode: req.body.pincode ?? oldData.pincode,
            profile_status: oldData.profile_status
        };

        await updateProfileModel(transporterId, data);

        for (const file of oldFiles) {
            try {
                await cloudinary.uploader.destroy(file.public_id, {
                    resource_type: file.resource_type,
                    type: file.type
                });
            } catch (err) {
                console.log("Old file delete error:", err.message);
            }
        }

        const status = oldData.profile_status === "REJECTED"
            ? "PENDING"
            : oldData.profile_status;

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: { profile_status: status }
        });

    } catch (error) {

        for (const file of uploadedFiles) {
            try {
                await cloudinary.uploader.destroy(file.public_id, {
                    resource_type: file.resource_type,
                    type: file.type
                });
            } catch (err) {
                console.log("New file delete error:", err.message);
            }
        }

        console.log("Update Profile Error:", error.message);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = {
    saveProfileDeteal,
    getProfileDeteal,
    getTransporterProfileStatus,
    updateProfile
};
