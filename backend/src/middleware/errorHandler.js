export function errorHandler(err, req, res, next) {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON in request body",
    });
  }

  if (err.code === "23505") {
    return res.status(409).json({
      success: false,
      message: "Record already exists",
    });
  }

  const status = err.status || 500;
  if (status >= 500) {
    console.error(err);
  }

  return res.status(status).json({
    success: false,
    message: status < 500 ? err.message : "Something went wrong on the server",
  });
}
