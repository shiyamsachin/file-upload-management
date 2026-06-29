const File = require("../models/File");
const fs = require("fs");

// Upload File
const uploadFile = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded",
            });
        }

        if (!req.user) {
            return res.status(401).json({
                message: "User not authenticated",
            });
        }

        const file = await File.create({
            filename: req.file.filename,
            originalname: req.file.originalname,
            mimetype: req.file.mimetype,
            size: req.file.size,
            path: req.file.path,
            uploadedBy: req.user._id,
        });

        res.status(201).json({
            message: "File uploaded successfully",
            file,
        });

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// Get All Uploaded Files
const getFiles = async (req, res) => {
    try {
        const files = await File.find({
            uploadedBy: req.user._id,
        });

        res.status(200).json(files);

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// Delete File
const deleteFile = async (req, res) => {
    try {
        const file = await File.findById(req.params.id);

        if (!file) {
            return res.status(404).json({
                message: "File not found",
            });
        }

        // Check ownership
        if (file.uploadedBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "Access denied",
            });
        }

        // Delete file from uploads folder
        if (fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
        }

        // Delete from MongoDB
        await File.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "File deleted successfully",
        });

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

module.exports = {
    uploadFile,
    getFiles,
    deleteFile,
};