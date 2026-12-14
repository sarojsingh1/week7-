module.exports = (err, req, res, next) => {
  console.error(err);

  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((item) => item.message);
    return res.status(400).json({ success: false, message: "Validation failed.", errors });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ success: false, message: "Invalid task ID format." });
  }

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ success: false, message: "Invalid JSON request body." });
  }

  const statusCode = err.statusCode || 500;
  const message = statusCode === 500
    ? "Internal server error. Please try again later."
    : err.message;

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" && statusCode === 500
      ? { detail: err.message }
      : {})
  });
};
