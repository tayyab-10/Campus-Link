const cloudinary = require("cloudinary").v2;
const fs = require("fs");
const path = require("path");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Helper function to determine MIME type
const getMimeType = (filename, resourceType, format) => {
  const ext = path.extname(filename).toLowerCase();
  
  // Audio types
  if (['.mp3', '.wav', '.ogg', '.webm', '.m4a'].includes(ext)) {
    return `audio/${ext.slice(1)}`.replace('m4a', 'mp4');
  }
  
  // Image types
  if (['.jpg', '.jpeg', '.png', '.gif', '.webp', '.bmp', '.tiff'].includes(ext)) {
    return `image/${ext.slice(1)}`.replace('jpg', 'jpeg');
  }
  
  // Video types
  if (['.mp4', '.mov', '.avi', '.webm', '.mkv'].includes(ext)) {
    return `video/${ext.slice(1)}`;
  }
  
  // Fallback to Cloudinary's detected type
  if (resourceType === 'video') return 'video/webm';
  if (resourceType === 'image') return `image/${format}`;
  if (resourceType === 'raw') {
    if (format === 'pdf') return 'application/pdf';
    if (format === 'mp3') return 'audio/mpeg';
  }
  
  return 'application/octet-stream';
};

const uploadFileToCloudinary = (
  fieldName, 
  folder, 
  multiple = false, 
  required = false,
  useOriginalFilename = true
) => async (req, res, next) => {
  try {
    console.log(`Processing field: ${fieldName}`);
    console.log("req.files:", req.files);

    const files = req?.files?.[fieldName];

    if (!files) {
      console.log(`No files found for field: ${fieldName}`);
      if (required) {
        return res.status(400).json({ 
          message: `No file uploaded in field: ${fieldName}` 
        });
      }
      return next();
    }

    const fileArray = multiple && Array.isArray(files) ? files : [files];
    const uploadedFiles = [];

    for (const file of fileArray) {
      const ext = path.extname(file.name).toLowerCase();
      const isImage = ['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(ext);
      const isAudio = ['.mp3', '.wav', '.ogg', '.webm', '.m4a'].includes(ext);
      const isVideo = ['.mp4', '.mov', '.webm'].includes(ext);
      
      // Determine resource type
      let resourceType = 'raw';
      if (isImage) resourceType = 'image';
      if (isAudio || isVideo) resourceType = 'video'; // Cloudinary treats audio as video

      const uploadOptions = {
        folder,
        resource_type: resourceType,
        use_filename: useOriginalFilename,
        unique_filename: false,
        overwrite: false,
        chunk_size: 10 * 1024 * 1024, // 10MB chunks for large files
      };

      // Special handling for audio files
      if (isAudio) {
        uploadOptions.resource_type = 'video';
        uploadOptions.format = ext.slice(1);
      }

      console.log(`Uploading ${file.name} as ${resourceType}...`);
      const uploadResult = await cloudinary.uploader.upload(
        file.tempFilePath, 
        uploadOptions
      );

      // Clean up temp file
      fs.unlinkSync(file.tempFilePath);

      uploadedFiles.push({
        url: uploadResult.secure_url,
        public_id: uploadResult.public_id,
        name: file.originalname || file.name || "file",
        format: uploadResult.format,
        type: getMimeType(
          file.originalname || file.name,
          uploadResult.resource_type,
          uploadResult.format
        ),
        original_filename: file.originalname,
        size: file.size
      });
    }

    if (!req.filesUploaded) req.filesUploaded = {};
    req.filesUploaded[fieldName] = multiple ? uploadedFiles : uploadedFiles[0];

    console.log('Upload completed:', {
      field: fieldName,
      count: uploadedFiles.length,
      files: uploadedFiles.map(f => ({
        name: f.name,
        type: f.type,
        size: f.size
      }))
    });

    next();
  } catch (error) {
    console.error("Cloudinary upload error:", error);
    
    // Clean up any remaining temp files
    if (req.files?.[fieldName]) {
      const files = Array.isArray(req.files[fieldName]) ? 
        req.files[fieldName] : [req.files[fieldName]];
      files.forEach(file => {
        if (fs.existsSync(file.tempFilePath)) {
          fs.unlinkSync(file.tempFilePath);
        }
      });
    }

    res.status(500).json({ 
      success: false,
      message: "File upload failed",
      error: error.message 
    });
  }
};

module.exports = { uploadFileToCloudinary };