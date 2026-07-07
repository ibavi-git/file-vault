import { validationResult } from 'express-validator';
import { AppError } from '../utils/appError.js';

export const validate = (req, _res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) return next();

  const details = errors.array().map((error) => ({
    field: error.path,
    message: error.msg
  }));

  next(new AppError('Validation failed', 422, details));
};
