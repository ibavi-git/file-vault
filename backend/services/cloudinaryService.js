import { Readable } from 'node:stream';
import { cloudinary } from '../config/cloudinary.js';
import { sanitizeFileName } from '../utils/sanitizeFileName.js';

export const uploadBufferToCloudinary = ({ buffer, originalName, userId }) => {
  const folder = `cloudvault/${userId}`;
  const publicId = `${Date.now()}-${sanitizeFileName(originalName).replace(/\.[^.]+$/, '')}`;

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        public_id: publicId,
        resource_type: 'auto',
        use_filename: false,
        unique_filename: true
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    Readable.from(buffer).pipe(uploadStream);
  });
};

export const deleteFromCloudinary = (publicId, resourceType = 'raw') => {
  return cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
};
