class ErrorResponse extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // Log to console for dev
  if (process.env.NODE_ENV === 'development') {
    console.error('Error Stack:', err);
  }

  // 1. Mongoose Bad ObjectId (CastError - যেমন ভুল ID দিলে)
  if (err.name === 'CastError') {
    const message = `Resource not found with id of ${err.value}`;
    error = new ErrorResponse(message, 404);
  }

  // 2. Mongoose Duplicate Key Error (Code 11000 - যেমন একই ইমেইল বা স্কিল দুইবার দিলে)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    const message = `Duplicate field value entered for '${field}'. Please use another value`;
    error = new ErrorResponse(message, 400);
  }

  // 3. Mongoose Validation Error (যেমন রিকোয়ার্ড ফিল্ড না দিলে)
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map((val) => val.message).join(', ');
    error = new ErrorResponse(message, 400);
  }

  // 4. JWT Authentication Errors
  if (err.name === 'JsonWebTokenError') {
    error = new ErrorResponse('Not authorized, invalid token', 401);
  }

  if (err.name === 'TokenExpiredError') {
    error = new ErrorResponse('Not authorized, token expired', 401);
  }

  res.status(error.statusCode || 500).json({
    success: false,
    message: error.message || 'Server Error',
  });
};

// 404 Not Found Middleware
const notFound = (req, res, next) => {
  const error = new ErrorResponse(`Not Found - ${req.originalUrl}`, 404);
  next(error);
};

module.exports = { ErrorResponse, errorHandler, notFound };