// routes/taskRoutes.js - Defines routes for task management (CRUD operations and task-related queries)
const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  createTask,
  getTasks,
  getTasksByProject,
  getTaskById,
  updateTask,
  deleteTask
} = require('../controllers/taskController');

// All routes are protected
router.use(protect);

// Task CRUD
router.route('/')
  .get(getTasks)
  .post(createTask);

router.get('/project/:projectId', getTasksByProject);

router.route('/:id')
  .get(getTaskById)
  .put(updateTask)
  .delete(deleteTask);

module.exports = router;