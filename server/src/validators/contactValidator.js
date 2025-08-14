const Joi = require('joi');

const validateContact = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string()
      .trim()
      .min(2)
      .max(100)
      .required()
      .messages({
        'string.empty': 'Name is required',
        'string.min': 'Name must be at least 2 characters long',
        'string.max': 'Name cannot exceed 100 characters',
      }),
    
    email: Joi.string()
      .email()
      .trim()
      .lowercase()
      .max(100)
      .required()
      .messages({
        'string.empty': 'Email is required',
        'string.email': 'Please enter a valid email address',
        'string.max': 'Email cannot exceed 100 characters',
      }),
    
    subject: Joi.string()
      .trim()
      .max(200)
      .allow('')
      .messages({
        'string.max': 'Subject cannot exceed 200 characters',
      }),
    
    message: Joi.string()
      .trim()
      .min(10)
      .max(2000)
      .required()
      .messages({
        'string.empty': 'Message is required',
        'string.min': 'Message must be at least 10 characters long',
        'string.max': 'Message cannot exceed 2000 characters',
      })
  });

  const { error } = schema.validate(req.body);
  
  if (error) {
    return res.status(400).json({
      success: false,
      error: error.details[0].message
    });
  }

  next();
};

module.exports = {
  validateContact
};