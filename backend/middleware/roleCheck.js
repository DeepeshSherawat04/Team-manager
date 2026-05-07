// roleCheck.js - Middleware functions to check user roles and permissions for accessing certain routes. Includes checks for admin users, project admins, and project members.
const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({
      success: false,
      message: 'Access denied. Admin privileges required.'
    });
  }
};

// Check if user is project admin (creator or admin member of specific project)
const isProjectAdmin = async (req, res, next) => {
  try {
    const Project = require('../models/Project');
    const project = await Project.findById(req.params.projectId || req.body.projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    // Check if user is the creator
    const isCreator = project.createdBy.toString() === req.user._id.toString();

    // Check if user is an admin member
    const member = project.members.find(
      m => m.user.toString() === req.user._id.toString() && m.role === 'admin'
    );

    if (isCreator || member) {
      req.project = project; // Attach project to request for later use
      next();
    } else {
      res.status(403).json({
        success: false,
        message: 'Access denied. Project admin privileges required.'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error checking project permissions'
    });
  }
};

// Check if user is project member (can view and update assigned tasks)
const isProjectMember = async (req, res, next) => {
  try {
    const Project = require('../models/Project');
    const project = await Project.findById(req.params.projectId || req.body.projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    // Check if user is creator
    const isCreator = project.createdBy.toString() === req.user._id.toString();

    // Check if user is any member (admin or member)
    const isMember = project.members.some(
      m => m.user.toString() === req.user._id.toString()
    );

    if (isCreator || isMember) {
      req.project = project;
      next();
    } else {
      res.status(403).json({
        success: false,
        message: 'Access denied. You are not a member of this project.'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error checking project membership'
    });
  }
};

module.exports = { isAdmin, isProjectAdmin, isProjectMember };