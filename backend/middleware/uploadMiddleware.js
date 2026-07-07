import multer from 'multer';
import { AppError } from '../utils/appError.js';

const allowedMimeTypes = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'application/pdf',
  'text/plain',
  'text/csv',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/zip',
  'application/x-zip-compressed',
  'application/json',
  'video/mp4',
  'audio/mpeg'
]);

const maxFileSizeMb = Number(process.env.MAX_FILE_SIZE_MB || 25);

export const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: maxFileSizeMb * 1024 * 1024,
    files: Number(process.env.MAX_FILES_PER_UPLOAD || 10)
  },
  fileFilter: (_req, file, cb) => {
    if (!allowedMimeTypes.has(file.mimetype)) {
      return cb(new AppError(`Unsupported file type: ${file.mimetype}`, 415));
    }
    cb(null, true);
  }
});

export const handleMulterError = (err, _req, _res, next) => {
  if (err instanceof multer.MulterError) {
    const message = err.code === 'LIMIT_FILE_SIZE'
      ? `File exceeds ${maxFileSizeMb}MB limit`
      : err.message;
    return next(new AppError(message, 400));
  }
  next(err);
};
