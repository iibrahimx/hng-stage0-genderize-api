function sendSuccess(res, statusCode, data) {
  return res.status(statusCode).json({
    status: "success",
    data,
  });
}

function sendError(res, statusCode, message) {
  return res.status(statusCode).json({
    status: "error",
    message,
  });
}

module.exports = {
  sendSuccess,
  sendError,
};
