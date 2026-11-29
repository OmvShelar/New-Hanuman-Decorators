const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const ApiError = require('../utils/ApiError');
const { asyncHandler } = require('../utils/ApiResponse');

const COOKIE_NAME = 'nhd_admin_token';

const protectAdmin = asyncHandler(async (req, res, next) => {
  let token = req.cookies?.[COOKIE_NAME];

  if (!token && req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    throw new ApiError(401, 'Authentication required. Please log in as administrator.');
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new ApiError(500, 'Server JWT configuration is missing.');
  }

  const decoded = jwt.verify(token, secret);
  const admin = await Admin.findById(decoded.id);

  if (!admin || !admin.isActive || admin.role !== 'owner') {
    throw new ApiError(401, 'Administrator account is inactive or unauthorized.');
  }

  if (admin.changedPasswordAfter(decoded.iat)) {
    throw new ApiError(401, 'Password was recently changed. Please log in again.');
  }

  req.admin = admin;
  next();
});

module.exports = { protectAdmin, COOKIE_NAME };
