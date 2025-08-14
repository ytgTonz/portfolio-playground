const Contact = require('../models/Contact');
const asyncHandler = require('../utils/asyncHandler');
const ErrorResponse = require('../utils/errorResponse');
const sendEmail = require('../utils/sendEmail');

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
const submitContact = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Get client IP and user agent
  const ipAddress = req.ip || req.connection.remoteAddress;
  const userAgent = req.get('User-Agent');

  // Create contact entry
  const contact = await Contact.create({
    name,
    email,
    subject,
    message,
    ipAddress,
    userAgent
  });

  // Send notification email (optional)
  if (process.env.NOTIFY_EMAIL) {
    try {
      await sendEmail({
        to: process.env.NOTIFY_EMAIL,
        subject: `New Contact Form Submission - ${subject || 'No Subject'}`,
        text: `
          New contact form submission:
          
          Name: ${name}
          Email: ${email}
          Subject: ${subject || 'N/A'}
          
          Message:
          ${message}
          
          Submitted at: ${new Date().toLocaleString()}
          IP Address: ${ipAddress}
        `
      });
    } catch (emailError) {
      console.error('Failed to send notification email:', emailError);
      // Continue execution - don't fail the contact submission
    }
  }

  // Send auto-reply email (optional)
  if (process.env.SEND_AUTO_REPLY === 'true') {
    try {
      await sendEmail({
        to: email,
        subject: 'Thank you for contacting me!',
        text: `
          Hi ${name},
          
          Thank you for reaching out! I've received your message and will get back to you as soon as possible.
          
          Best regards,
          ytgTonz
        `
      });
    } catch (emailError) {
      console.error('Failed to send auto-reply email:', emailError);
      // Continue execution
    }
  }

  res.status(201).json({
    success: true,
    message: 'Your message has been sent successfully! I\'ll get back to you soon.',
    data: {
      id: contact._id,
      createdAt: contact.createdAt
    }
  });
});

// @desc    Get all contact submissions
// @route   GET /api/contact
// @access  Private (Admin only)
const getContacts = asyncHandler(async (req, res) => {
  const { status, limit = 20, page = 1 } = req.query;

  let query = {};
  if (status) {
    query.status = status;
  }

  const contacts = await Contact.find(query)
    .sort({ createdAt: -1 })
    .limit(parseInt(limit))
    .skip((parseInt(page) - 1) * parseInt(limit));

  const total = await Contact.countDocuments(query);

  res.status(200).json({
    success: true,
    count: contacts.length,
    total,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / parseInt(limit))
    },
    data: contacts
  });
});

// @desc    Get single contact submission
// @route   GET /api/contact/:id
// @access  Private (Admin only)
const getContact = asyncHandler(async (req, res, next) => {
  const contact = await Contact.findById(req.params.id);

  if (!contact) {
    return next(new ErrorResponse(`Contact not found with id ${req.params.id}`, 404));
  }

  // Mark as read if not already read
  if (contact.status === 'new') {
    contact.status = 'read';
    contact.readAt = new Date();
    await contact.save();
  }

  res.status(200).json({
    success: true,
    data: contact
  });
});

// @desc    Update contact status
// @route   PUT /api/contact/:id
// @access  Private (Admin only)
const updateContactStatus = asyncHandler(async (req, res, next) => {
  const { status } = req.body;

  const updateData = { status };
  if (status === 'replied' && !req.body.repliedAt) {
    updateData.repliedAt = new Date();
  }

  const contact = await Contact.findByIdAndUpdate(
    req.params.id,
    updateData,
    {
      new: true,
      runValidators: true
    }
  );

  if (!contact) {
    return next(new ErrorResponse(`Contact not found with id ${req.params.id}`, 404));
  }

  res.status(200).json({
    success: true,
    data: contact
  });
});

module.exports = {
  submitContact,
  getContacts,
  getContact,
  updateContactStatus
};