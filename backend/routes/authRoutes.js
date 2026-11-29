const express = require('express');
const authController = require('../controllers/authController');
const { protectAdmin } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateRequest');
const { loginLimiter, forgotPasswordLimiter } = require('../middleware/rateLimiters');
const {
  loginSchema,
  changePasswordSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} = require('../utils/validators');

const router = express.Router();

router.post('/login', loginLimiter, validateRequest(loginSchema), authController.login);
router.post('/logout', authController.logout);
router.post(
  '/forgot-password',
  forgotPasswordLimiter,
  validateRequest(forgotPasswordSchema),
  authController.forgotPassword
);
router.post(
  '/reset-password/:token',
  forgotPasswordLimiter,
  validateRequest(resetPasswordSchema),
  authController.resetPassword
);

// Protected owner-only routes
router.get('/me', protectAdmin, authController.getMe);
router.put(
  '/change-password',
  protectAdmin,
  validateRequest(changePasswordSchema),
  authController.changePassword
);

module.exports = router;
