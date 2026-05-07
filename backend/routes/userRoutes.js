// routes/userRoutes.js - Defines routes for user-related operations (fetching user data)
const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { getUsers, getUserById } = require('../controllers/userController');

// All routes are protected
router.use(protect);

router.get('/', getUsers);
router.get('/:id', getUserById);

module.exports = router;