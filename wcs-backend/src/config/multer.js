import fs from 'fs';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadsDir = process.env.UPLOAD_DIR || 'uploads';
const absoluteUploadsPath = path.join(__dirname, '..', '..', uploadsDir);

if (!fs.existsSync(absoluteUploadsPath)) {
  fs.mkdirSync(absoluteUploadsPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: absoluteUploadsPath,
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const extension = path.extname(file.originalname);
    cb(null, `${uniqueSuffix}${extension}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image uploads are allowed'));
  }
};

export const upload = multer({ storage, fileFilter });
