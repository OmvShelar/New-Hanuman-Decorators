const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const ApiError = require('../utils/ApiError');
const { sendResponse, asyncHandler } = require('../utils/ApiResponse');
const { COOKIE_NAME } = require('../middleware/authMiddleware');
const { sendPasswordResetEmail } = require('../services/emailService');

function signToken(adminId) {
  return jwt.sign({ id: adminId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
}

function getCookieOptions() {
  const isProd = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  };
}

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email: email.toLowerCase() }).select('+password');

  if (!admin || !(await admin.comparePassword(password))) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  if (!admin.isActive || admin.role !== 'owner') {
    throw new ApiError(403, 'Administrator access is disabled.');
  }

  admin.lastLoginAt = new Date();
  await admin.save({ validateBeforeSave: false });

  const token = signToken(admin._id);
  res.cookie(COOKIE_NAME, token, getCookieOptions());

  return sendResponse(res, 200, 'Authenticated successfully', {
    admin: {
      id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      lastLoginAt: admin.lastLoginAt,
    },
  });
});

const logout = asyncHandler(async (req, res) => {
  const isProd = process.env.NODE_ENV === 'production';
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? 'none' : 'lax',
    path: '/',
  });
  return sendResponse(res, 200, 'Logged out successfully');
});

const getMe = asyncHandler(async (req, res) => {
  return sendResponse(res, 200, 'Current administrator', {
    admin: {
      id: req.admin._id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
      lastLoginAt: req.admin.lastLoginAt,
    },
  });
});

const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const admin = await Admin.findById(req.admin._id).select('+password');

  if (!admin || !(await admin.comparePassword(currentPassword))) {
    throw new ApiError(401, 'Current password is incorrect.');
  }

  admin.password = newPassword;
  await admin.save();

  const token = signToken(admin._id);
  res.cookie(COOKIE_NAME, token, getCookieOptions());

  return sendResponse(res, 200, 'Password updated successfully.');
});

const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const admin = await Admin.findOne({ email: email.toLowerCase(), isActive: true });

  // Always return uniform success to prevent email enumeration
  if (!admin) {
    return sendResponse(
      res,
      200,
      'If an administrator account matches that email, reset instructions have been dispatched.'
    );
  }

  const rawToken = crypto.randomBytes(32).toString('hex');
  const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');

  admin.resetPasswordTokenHash = tokenHash;
  admin.resetPasswordExpires = new Date(Date.now() + 20 * 60 * 1000);
  await admin.save({ validateBeforeSave: false });

  const frontendBase = process.env.FRONTEND_URL || 'http://localhost:5173';
  const resetUrl = `${frontendBase}/admin/reset-password/${rawToken}`;

  try {
    await sendPasswordResetEmail(admin, resetUrl);
  } catch (err) {
    admin.resetPasswordTokenHash = undefined;
    admin.resetPasswordExpires = undefined;
    await admin.save({ validateBeforeSave: false });
    throw new ApiError(500, 'Unable to send password reset email. Check SMTP configuration.');
  }

  return sendResponse(
    res,
    200,
    'If an administrator account matches that email, reset instructions have been dispatched.'
  );
});

const resetPassword = asyncHandler(async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
  const admin = await Admin.findOne({
    resetPasswordTokenHash: tokenHash,
    resetPasswordExpires: { $gt: new Date() },
  }).select('+password');

  if (!admin) {
    throw new ApiError(400, 'Reset token is invalid or has expired.');
  }

  admin.password = password;
  admin.resetPasswordTokenHash = undefined;
  admin.resetPasswordExpires = undefined;
  await admin.save();

  const authToken = signToken(admin._id);
  res.cookie(COOKIE_NAME, authToken, getCookieOptions());

  return sendResponse(res, 200, 'Password reset successful.');
});

module.exports = {
  login,
  logout,
  getMe,
  changePassword,
  forgotPassword,
  resetPassword,
};
