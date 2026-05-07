// controllers/dashboardController.js - Handles fetching statistics and data for the dashboard
const Task = require('../models/Task');
const Project = require('../models/Project');
const User = require('../models/User');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private
const getDashboardStats = async (req, res) => {
  try {
    let matchCondition = {};

    // If not admin, only show stats for user's projects/tasks
    if (req.user.role !== 'admin') {
      // Find projects user is part of
      const userProjects = await Project.find({
        $or: [
          { createdBy: req.user._id },
          { 'members.user': req.user._id }
        ]
      }).select('_id');

      const projectIds = userProjects.map(p => p._id);

      matchCondition = {
        $or: [
          { project: { $in: projectIds } },
          { assignedTo: req.user._id },
          { createdBy: req.user._id }
        ]
      };
    }

    // Total tasks count
    const totalTasks = await Task.countDocuments(matchCondition);

    // Tasks by status
    const tasksByStatus = await Task.aggregate([
      { $match: matchCondition },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    // Format status counts
    const statusCounts = {
      todo: 0,
      'in-progress': 0,
      done: 0
    };
    tasksByStatus.forEach(item => {
      statusCounts[item._id] = item.count;
    });

    // Tasks by priority
    const tasksByPriority = await Task.aggregate([
      { $match: matchCondition },
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 }
        }
      }
    ]);

    // Overdue tasks (dueDate < today and status != done)
    const today = new Date();
    const overdueTasks = await Task.countDocuments({
      ...matchCondition,
      dueDate: { $lt: today },
      status: { $ne: 'done' }
    });

    // Recent tasks (last 7 days)
    const lastWeek = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const recentTasks = await Task.countDocuments({
      ...matchCondition,
      createdAt: { $gte: lastWeek }
    });

    // Total projects
    let totalProjects;
    if (req.user.role === 'admin') {
      totalProjects = await Project.countDocuments();
    } else {
      totalProjects = await Project.countDocuments({
        $or: [
          { createdBy: req.user._id },
          { 'members.user': req.user._id }
        ]
      });
    }

    res.status(200).json({
      success: true,
      data: {
        totalTasks,
        totalProjects,
        statusCounts,
        tasksByPriority,
        overdueTasks,
        recentTasks,
        completionRate: totalTasks > 0 ? Math.round((statusCounts.done / totalTasks) * 100) : 0
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get tasks per user (for admin dashboard)
// @route   GET /api/dashboard/tasks-per-user
// @access  Private (Admin only)
const getTasksPerUser = async (req, res) => {
  try {
    const tasksPerUser = await Task.aggregate([
      {
        $group: {
          _id: '$assignedTo',
          totalTasks: { $sum: 1 },
          completedTasks: {
            $sum: { $cond: [{ $eq: ['$status', 'done'] }, 1, 0] }
          }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user'
        }
      },
      { $unwind: '$user' },
      {
        $project: {
          _id: 0,
          userId: '$_id',
          name: '$user.name',
          email: '$user.email',
          totalTasks: 1,
          completedTasks: 1,
          pendingTasks: { $subtract: ['$totalTasks', '$completedTasks'] }
        }
      }
    ]);

    res.status(200).json({
      success: true,
      data: tasksPerUser
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get recent activity
// @route   GET /api/dashboard/recent-activity
// @access  Private
const getRecentActivity = async (req, res) => {
  try {
    let matchCondition = {};

    if (req.user.role !== 'admin') {
      const userProjects = await Project.find({
        $or: [
          { createdBy: req.user._id },
          { 'members.user': req.user._id }
        ]
      }).select('_id');

      const projectIds = userProjects.map(p => p._id);
      matchCondition = { project: { $in: projectIds } };
    }

    const recentTasks = await Task.find(matchCondition)
      .populate('assignedTo', 'name')
      .populate('project', 'name')
      .sort({ updatedAt: -1 })
      .limit(10);

    res.status(200).json({
      success: true,
      data: recentTasks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  getDashboardStats,
  getTasksPerUser,
  getRecentActivity
};