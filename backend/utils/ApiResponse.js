function sendResponse(res, statusCode, message, data = null, meta = null) {
  const payload = {
    success: statusCode >= 200 && statusCode < 400,
    message,
  };
  if (data !== null) payload.data = data;
  if (meta !== null) payload.meta = meta;
  return res.status(statusCode).json(payload);
}

const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = { sendResponse, asyncHandler };
