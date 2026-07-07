import File from '../models/File.js';
import { AppError } from '../utils/appError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sanitizeFileName } from '../utils/sanitizeFileName.js';
import { deleteFromCloudinary, uploadBufferToCloudinary } from '../services/cloudinaryService.js';

const getExtension = (name, fallback = 'file') => {
  const extension = name.split('.').pop();
  return extension && extension !== name ? extension.toLowerCase() : fallback.toLowerCase();
};

const fileQueryForUser = (userId, id) => ({ _id: id, userId });

export const uploadFiles = asyncHandler(async (req, res) => {
  if (!req.files?.length) {
    throw new AppError('At least one file is required', 400);
  }

  const uploadedFiles = [];

  for (const file of req.files) {
    const cleanName = sanitizeFileName(file.originalname);
    const result = await uploadBufferToCloudinary({
      buffer: file.buffer,
      originalName: cleanName,
      userId: req.user._id.toString()
    });

    const savedFile = await File.create({
      userId: req.user._id,
      originalName: cleanName,
      fileName: cleanName,
      url: result.secure_url,
      publicId: result.public_id,
      size: file.size,
      format: result.format || getExtension(cleanName, result.resource_type),
      resourceType: result.resource_type || 'raw'
    });

    uploadedFiles.push(savedFile);
  }

  res.status(201).json({ files: uploadedFiles });
});

export const listFiles = asyncHandler(async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 12);
  const search = req.query.search || '';
  const sortBy = req.query.sortBy || 'uploadedAt';
  const order = req.query.order === 'asc' ? 1 : -1;

  const filter = { userId: req.user._id };
  if (search) {
    filter.$or = [
      { originalName: { $regex: search, $options: 'i' } },
      { fileName: { $regex: search, $options: 'i' } },
      { format: { $regex: search, $options: 'i' } }
    ];
  }

  const [files, total] = await Promise.all([
    File.find(filter)
      .sort({ [sortBy]: order })
      .skip((page - 1) * limit)
      .limit(limit),
    File.countDocuments(filter)
  ]);

  res.json({
    files,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit) || 1
    }
  });
});

export const getFile = asyncHandler(async (req, res) => {
  const file = await File.findOne(fileQueryForUser(req.user._id, req.params.id));
  if (!file) {
    throw new AppError('File not found', 404);
  }
  res.json({ file });
});

export const renameFile = asyncHandler(async (req, res) => {
  const file = await File.findOne(fileQueryForUser(req.user._id, req.params.id));
  if (!file) {
    throw new AppError('File not found', 404);
  }

  file.fileName = sanitizeFileName(req.body.fileName);
  await file.save();

  res.json({ file });
});

export const deleteFile = asyncHandler(async (req, res) => {
  const file = await File.findOne(fileQueryForUser(req.user._id, req.params.id));
  if (!file) {
    throw new AppError('File not found', 404);
  }

  await deleteFromCloudinary(file.publicId, file.resourceType);
  await file.deleteOne();

  res.status(204).send();
});

export const downloadFile = asyncHandler(async (req, res) => {
  const file = await File.findOne(fileQueryForUser(req.user._id, req.params.id));
  if (!file) {
    throw new AppError('File not found', 404);
  }

  res.redirect(file.url);
});

export const dashboardStats = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const [storage, totalFiles, recentUploads] = await Promise.all([
    File.aggregate([
      { $match: { userId } },
      { $group: { _id: null, bytes: { $sum: '$size' } } }
    ]),
    File.countDocuments({ userId }),
    File.find({ userId }).sort({ uploadedAt: -1 }).limit(5)
  ]);

  res.json({
    storageUsed: storage[0]?.bytes || 0,
    totalFiles,
    recentUploads
  });
});
