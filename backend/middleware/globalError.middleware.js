export const globalErrorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Server Error";
  // console.log(err);

  res.status(statusCode).json({
    success: false,
    message,
  });
};
