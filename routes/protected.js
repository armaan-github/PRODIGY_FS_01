const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

// @route   GET /api/protected
// @desc    Test protected route
// @access  Private
router.get('/', protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: 'You have access to the protected data',
    user: req.user
  });
});

module.exports = router;
