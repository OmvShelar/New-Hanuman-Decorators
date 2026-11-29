const ApiError = require('../utils/ApiError');
const { sendResponse, asyncHandler } = require('../utils/ApiResponse');
const { uploadMedia, deleteMedia } = require('../services/mediaService');

const uploadSingle = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, 'No media file provided.');
  }
  const folder = req.body.folder || 'general';
  const result = await uploadMedia(req.file, folder);
  return sendResponse(res, 201, 'Media uploaded successfully', result);
});

const uploadMultiple = asyncHandler(async (req, res) => {
  if (!req.files || req.files.length === 0) {
    throw new ApiError(400, 'No media files provided.');
  }
  const folder = req.body.folder || 'gallery';
  const results = await Promise.all(req.files.map((file) => uploadMedia(file, folder)));
  return sendResponse(res, 201, 'Media files uploaded successfully', { files: results });
});

const removeMedia = asyncHandler(async (req, res) => {
  const { publicId } = req.body;
  if (!publicId) {
    throw new ApiError(400, 'publicId is required.');
  }
  await deleteMedia(publicId);
  return sendResponse(res, 200, 'Media deleted successfully');
});

module.exports = { uploadSingle, uploadMultiple, removeMedia };
