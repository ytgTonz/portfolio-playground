const express = require('express');
const {
  submitContact,
  getContacts,
  getContact,
  updateContactStatus
} = require('../controllers/contactController');
const { validateContact } = require('../validators/contactValidator');

const router = express.Router();

router.route('/')
  .post(validateContact, submitContact)
  .get(getContacts); // Add auth middleware for admin routes

router.route('/:id')
  .get(getContact)           // Add auth middleware for admin routes
  .put(updateContactStatus); // Add auth middleware for admin routes

module.exports = router;