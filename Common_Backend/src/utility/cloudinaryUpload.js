
const cloudinary = require("../config/cloudinary.config");

const uploadFile = (file, folder, isPrivate = false) => {

    return new Promise((resolve, reject) => {

        if (!file?.buffer) {
            return reject(new Error("File not found"));
        }

        const stream = cloudinary.uploader.upload_stream({

            folder: folder,
            resource_type: "auto",
            type: isPrivate ? "authenticated" : "upload"

        }, (err, result) => {

            if (err) return reject(err);

            resolve(result);
        });

        stream.end(file.buffer);
    });
};



const getPrivateUrl = (publicId, fileUrl) => {

    const parts = new URL(fileUrl).pathname.split("/").filter(Boolean);

    const resourceType = parts[1];

    const format = parts[parts.length - 1].split(".").pop();

    return cloudinary.utils.private_download_url(
        publicId,
        format,
        {
            resource_type: resourceType,
            type: "authenticated",
            expires_at: Math.floor(Date.now() / 1000) + 600,
            attachment: false
        }
    );
};



module.exports = { uploadFile, getPrivateUrl };
