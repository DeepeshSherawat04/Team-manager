// routes/dashboardRoutes.js - Defines routes for fetching dashboard statistics and data
const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { isAdmin } = require('../middleware/roleCheck');
const {
  getDashboardStats,
  getTasksPerUser,
  getRecentActivity
} = require('../controllers/dashboardController');

// All routes are protected
router.use(protect);

// Dashboard stats (accessible to all authenticated users)
router.get('/stats', getDashboardStats);

// Recent activity (accessible to all authenticated users)
router.get('/recent-activity', getRecentActivity);

// Tasks per user (admin only)
router.get('/tasks-per-user', isAdmin, getTasksPerUser);

module.exports = router;