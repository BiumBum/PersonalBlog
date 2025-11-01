// 404 - Not Found middleware
export const notFound = (req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error); // đưa lỗi sang errorHandler
};

// General error handler
export const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);

  res.json({
    message: err.message,
    // chỉ hiển thị stack trace ở môi trường dev
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};
