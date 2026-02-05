import multer from "multer";
import path from "path";

// Define storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Save files to 'uploads/' folder
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    // Rename file to avoid collisions (timestamp + original extension)
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

// File filter: only accept images
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true); // Accept file
  } else {
    cb(new Error("Only image files are allowed!"), false); // Reject file
  }
};

// Export multer instance
export const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
  fileFilter: fileFilter,
});
