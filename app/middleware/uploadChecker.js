const multer = require('multer');
const path = require('path');
const fs = require('fs');


const uploadDir = 'uploads/profiles';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const FILE_TYPE_MAP = {
    "image/png": "png",
    "image/jpeg": "jpeg",
    "image/jpg": "jpg",
    "image/webp": "webp"
};


const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const isValid = FILE_TYPE_MAP[file.mimetype];
        let uploadError = new Error("Invalid image type");

        if (isValid) {
            uploadError = null;
        }
        cb(uploadError, uploadDir);
    },
    filename: (req, file, cb) => {
        // Create a unique filename: user-id-timestamp.extension
        const extension = FILE_TYPE_MAP[file.mimetype];
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, `profile-${uniqueSuffix}.${extension}`);
    }
});

const fileFilter = (req, file, cb) => {
    if (FILE_TYPE_MAP[file.mimetype]) {
        cb(null, true);
    } else {
        cb(new Error("Only image files are allowed"), false);
    }
};

const uploadChecker = multer({
    storage: storage,
    limits: { 
        fileSize: 2 * 1024 * 1024 // 2MB limit
    },
    fileFilter: fileFilter
});

module.exports = uploadChecker;