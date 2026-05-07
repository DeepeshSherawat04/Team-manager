// routes/projectRoutes.js - Defines routes for project management (CRUD operations and member management)
const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject,
  addMember,
  removeMember
} = require('../controllers/projectController');

// All routes are protected
router.use(protect);

// Project CRUD
router.route('/')
  .get(getProjects)
  .post(createProject);

router.route('/:id')
  .get(getProjectById)
  .put(updateProject)
  .delete(deleteProject);

// Member management
router.post('/:id/members', addMember);
router.delete('/:id/members/:userId', removeMember);

module.exports = router;