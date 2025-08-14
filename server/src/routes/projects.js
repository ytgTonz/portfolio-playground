const express = require('express');
const {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject
} = require('../controllers/projectsController');

const router = express.Router();

router.route('/')
  .get(getProjects)
  .post(createProject); // Add auth middleware for admin routes

router.route('/:id')
  .get(getProject)
  .put(updateProject)   // Add auth middleware for admin routes
  .delete(deleteProject); // Add auth middleware for admin routes

module.exports = router;