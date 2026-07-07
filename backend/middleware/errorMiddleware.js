import { AppError } from '../utils/appError.js';

export const notFound = (req, _res, next) => {
  next(new AppError(`Route not found: ${req.originalUrl}`, 404));
};

export const errorHandler = (err, _req, res, _next) => {
  const statusCode = err.statusCode || 500;
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    console.error(err);
  }

  res.status(statusCode).json({
    message: err.isOperational ? err.message : 'Internal server error',
    details: err.details || undefined,
    stack: isProduction ? undefined : err.stack
  });
};
