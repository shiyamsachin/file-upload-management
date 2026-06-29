const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
    uploadFile,
    getFiles,
    deleteFile,
} = require("../controllers/fileController");

// Upload File
router.post("/upload", protect, upload.single("file"), uploadFile);

// Get All Uploaded Files
router.get("/", protect, getFiles);

// Delete File
router.delete("/:id", protect, deleteFile);

module.exports = router;