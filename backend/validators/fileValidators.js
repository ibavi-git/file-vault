import { body, param, query } from 'express-validator';

export const fileIdValidator = [
  param('id').isMongoId().withMessage('A valid file id is required')
];

export const renameFileValidator = [
  ...fileIdValidator,
  body('fileName').trim().isLength({ min: 1, max: 180 }).withMessage('File name must be between 1 and 180 characters')
];

export const listFilesValidator = [
  query('page').optional().isInt({ min: 1 }).toInt().withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt().withMessage('Limit must be between 1 and 100'),
  query('search').optional().trim().isLength({ max: 100 }).withMessage('Search must be 100 characters or less'),
  query('sortBy').optional().isIn(['uploadedAt', 'originalName', 'size', 'format']).withMessage('Invalid sort field'),
  query('order').optional().isIn(['asc', 'desc']).withMessage('Order must be asc or desc')
];
