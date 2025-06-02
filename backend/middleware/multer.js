import multer from 'multer';

// Configure multer storage
const storage = multer.diskStorage({
    // Define Filename for Uploading Files
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
})

// Initialized Multer with Configured Storage
const upload = multer({ storage });

export default upload;