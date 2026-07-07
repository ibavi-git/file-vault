import express from 'express';
import {
  deleteFile,
  downloadFile,
  getFile,
  listFiles,
  renameFile,
  uploadFiles
} from '../controllers/fileController.js';
import { protect } from '../middleware/authMiddleware.js';
import { handleMulterError, upload } from '../middleware/uploadMiddleware.js';
import { validate } from '../middleware/validateMiddleware.js';
import { fileIdValidator, listFilesValidator, renameFileValidator } from '../validators/fileValidators.js';

const router = express.Router();

router.use(protect);
router.get('/', listFilesValidator, validate, listFiles);
router.post('/upload', upload.array('files'), handleMulterError, uploadFiles);
router.get('/:id', fileIdValidator, validate, getFile);
router.get('/:id/download', fileIdValidator, validate, downloadFile);
router.patch('/:id/rename', renameFileValidator, validate, renameFile);
router.delete('/:id', fileIdValidator, validate, deleteFile);

export default router;
