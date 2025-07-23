const cloudinary = require("cloudinary").v2;
const fs = require("fs");
const path = require("path");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadFileToCloudinary =
  (fieldName, folder, multiple = false, required = false) =>
  async (req, res, next) => {
    try {
      const files = req?.files?.[fieldName];

      if (!files) {
        if (required) {
          return res
            .status(400)
            .json({ message: `No file uploaded in field: ${fieldName}` });
        }
        return next();
      }

      const fileArray = multiple && Array.isArray(files) ? files : [files];
      const uploadedFiles = [];

      for (const file of fileArray) {
        const ext = path.extname(file.name).toLowerCase();
        const isImage = [".jpg", ".jpeg", ".png", ".gif", ".bmp", ".webp", ".tiff"].includes(ext);
        const resourceType = isImage ? "image" : "raw";

        const uploadResult = await cloudinary.uploader.upload(file.tempFilePath, {
          folder,
          resource_type: resourceType,
        });

        fs.unlinkSync(file.tempFilePath);

        uploadedFiles.push({
          url: uploadResult.secure_url,
          public_id: uploadResult.public_id,
          format: uploadResult.format,
          type: uploadResult.resource_type,
        });
      }

      if (!req.filesUploaded) req.filesUploaded = {};
      req.filesUploaded[fieldName] = uploadedFiles;

      next();
    } catch (error) {
      console.error("Cloudinary upload error:", error);
      res.status(500).json({ message: "File upload failed", error: error.message });
    }
  };

module.exports = { uploadFileToCloudinary };
