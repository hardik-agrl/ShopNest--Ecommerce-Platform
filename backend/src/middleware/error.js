export function notFound(req, res) {
  res.status(404).json({ message: `Route ${req.originalUrl} was not found.` });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  const status = err.status || (err.name === "ValidationError" ? 400 : 500);
  res.status(status).json({
    message: status === 500 ? "Something went wrong on the server." : err.message,
    ...(process.env.NODE_ENV === "development" && { stack: err.stack })
  });
}

