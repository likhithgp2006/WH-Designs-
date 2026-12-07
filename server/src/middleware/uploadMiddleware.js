const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Use /tmp/uploads on Vercel/Netlify/Lambda (read-only app bundle) or local uploads folder
const isServerless = Boolean(
  process.env.VERCEL || process.env.NETLIFY || process.env.AWS_LAMBDA_FUNCTION_NAME
);
const uploadDir = isServerless
  ? '/tmp/uploads'
  : path.join(__dirname, '../../uploads');

try {
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
} catch (err) {
  console.warn('[Upload Middleware] Could not create upload dir:', err.message);
}

// Multer storage configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const sanitizedOriginal = file.originalname.replace(/[^a-zA-Z0-9.]/g, '_');
    cb(null, `${uniqueSuffix}-${sanitizedOriginal}`);
  },
});

// File filter (accept images and video formats)
const fileFilter = (req, file, cb) => {
  const allowedExtensions = /jpeg|jpg|png|webp|svg|gif|mp4|webm|mov|mkv/;
  const extname = allowedExtensions.test(
    path.extname(file.originalname).toLowerCase()
  );
  const mimetype = /image\/(jpeg|jpg|png|webp|svg\+xml|gif)|video\/(mp4|webm|quicktime|x-matroska)/.test(
    file.mimetype
  );

  if (extname || mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Only image (JPG, PNG, WEBP, GIF) and video files (MP4, WEBM, MOV) are allowed!'));
  }
};

// 50MB file limit to comfortably handle design video walk-arounds
const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter,
});

module.exports = upload;
