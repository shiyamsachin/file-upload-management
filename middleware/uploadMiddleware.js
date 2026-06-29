const multer = require("multer");
const path = require("path");

// Configure storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {
        const uniqueName = Date.now() + path.extname(file.originalname);
        cb(null, uniqueName);
    },
});

// File filter (optional)
const fileFilter = (req, file, cb) => {
    cb(null, true);
};

// Multer upload middleware
const upload = multer({
    storage,
    fileFilter,
});

module.exports = upload;