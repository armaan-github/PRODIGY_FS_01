const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const { 
  getUsers, 
  getUser, 
  updateUser, 
  deleteUser 
} = require('../controllers/users');
const { protect, authorize } = require('../middleware/auth');

// All routes below are protected and require admin role
router.use(protect);
router.use(authorize('admin'));

// Get all users
router.get('/', getUsers);

// Get, update and delete single user
router.route('/:id')
  .get(getUser)
  .put(
    [
      check('name', 'Name is required').not().isEmpty(),
      check('email', 'Please include a valid email').isEmail()
    ],
    updateUser
  )
  .delete(deleteUser);

module.exports = router;
