// ------------------------------------------- MEMORY STORAGE { cloudinary } --------------------------------------
const multer = require("multer");

const storage = multer.memoryStorage();

const upload = multer({

    storage: storage,

    limits: {
        fileSize: 10 * 1024 * 1024,
        files: 3
    },

    fileFilter: (req, file, cbfn) => {

        const imageTypes = ["image/jpeg", "image/png", "image/webp"];

        const documentTypes = [...imageTypes, "application/pdf"];

        if (file.fieldname === "profile_image") {

            if (!imageTypes.includes(file.mimetype)) {
                return cbfn(new Error("Profile image must be JPG, PNG or WEBP"));
            }

        } else if (file.fieldname === "aadhar_image" || file.fieldname === "pancard_image") {

            if (!documentTypes.includes(file.mimetype)) {
                return cbfn(new Error("Invalid document format"));
            }

        } else {

            return cbfn(new Error("Invalid file field"));
        }

        cbfn(null, true);
    }

});

module.exports = upload;
// ----------------------------------------  DISK STORAGE -----------------------------------------
// const multer = require("multer");
// const fs = require("fs");

// const storage = multer.diskStorage({

//     destination: (req, file, cbfn) => {

//         let location = file.fieldname;

//         if (location === "profile_image")
//             location = "profile_image";

//         const uploadPath = `../Uploads/${req.transporterId}/${location}`;

//         fs.mkdirSync(uploadPath, { recursive: true });

//         req.file = uploadPath;

//         cbfn(null, uploadPath);

//     },

//     filename: (req, file, cbfn) => {

//         let extantion = file.originalname.split(".").pop();

//         let filename = `${req.body.name}_${file.fieldname}.${extantion}`;

//         cbfn(null, filename);
//     }
// });

// const upload = multer({ storage: storage });

// module.exports = upload;
