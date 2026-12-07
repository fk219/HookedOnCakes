import multer from 'multer';

// Configure multer storage
const storage = multer.diskStorage({
    // Define Filename for Uploading Files
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
})

// Initialized Multer with configured storage and safe upload limits.
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('Only image uploads are allowed.'));
    }
    cb(null, true);
  }
});

export default upload;