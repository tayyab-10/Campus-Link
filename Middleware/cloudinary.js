const cloudinary = require("cloudinary").v2;
const fs = require("fs");

// Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Middleware to handle file uploads (any type of file)
const uploadFileToCloudinary =
  (fieldName, folder, multiple = false, required) =>
  async (req, res, next) => {
    try {
      if (!req.files || !req.files[fieldName]) {
        if (required) {
          return res
            .status(400)
            .json({ message: `No file uploaded in field: ${fieldName}` });
        }
        return next();
      }

      const files = req.files[fieldName];
      const uploadedFiles = [];

      // Handle multiple files
      if (multiple && Array.isArray(files)) {
        for (const file of files) {
          const uploadResult = await cloudinary.uploader.upload(file.tempFilePath, { folder, resource_type: "auto" });
          fs.unlinkSync(file.tempFilePath);
          uploadedFiles.push({ url: uploadResult.secure_url, public_id: uploadResult.public_id });
        }
      } 
      // Handle single file
      else {
        const file = multiple ? files[0] : files; // Ensure single file handling
        const uploadResult = await cloudinary.uploader.upload(file.tempFilePath, { folder, resource_type: "auto" });
        fs.unlinkSync(file.tempFilePath);
        uploadedFiles.push({ url: uploadResult.secure_url, public_id: uploadResult.public_id });
      }

      // Attach files to the request object under the field name
      if (!req.filesUploaded) req.filesUploaded = {};
      req.filesUploaded[fieldName] = uploadedFiles;
      next();
    } catch (error) {
      console.error("Error uploading file:", error);
      res.status(500).json({ message: "File upload failed", error: error.message });
    }
  };

module.exports = { uploadFileToCloudinary };
