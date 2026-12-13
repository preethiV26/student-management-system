const { body, param, validationResult } = require('express-validator');

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

const idRule = [
  param('id').isInt({ min: 1 }).withMessage('id must be a positive number'),
];

const createStudentRules = [
  body('roll_number').trim().notEmpty().withMessage('roll_number is required')
    .isLength({ max: 20 }).withMessage('roll_number max 20 characters'),
  body('name').trim().notEmpty().withMessage('name is required')
    .isLength({ max: 100 }).withMessage('name max 100 characters'),
  body('email').trim().isEmail().withMessage('valid email is required'),
  body('phone').optional({ values: 'falsy' })
    .matches(/^[0-9]{10}$/).withMessage('phone must be 10 digits'),
  body('department').trim().notEmpty().withMessage('department is required'),
  body('year').isInt({ min: 1, max: 4 }).withMessage('year must be between 1 and 4'),
  body('cgpa').optional().isFloat({ min: 0, max: 10 }).withMessage('cgpa must be between 0 and 10'),
  body('dob').optional().isISO8601().withMessage('dob must be a date like 2004-05-26'),
];

const updateStudentRules = [
  body('roll_number').optional().trim().notEmpty().withMessage('roll_number cannot be empty'),
  body('name').optional().trim().notEmpty().withMessage('name cannot be empty'),
  body('email').optional().trim().isEmail().withMessage('valid email is required'),
  body('phone').optional({ values: 'falsy' })
    .matches(/^[0-9]{10}$/).withMessage('phone must be 10 digits'),
  body('department').optional().trim().notEmpty().withMessage('department cannot be empty'),
  body('year').optional().isInt({ min: 1, max: 4 }).withMessage('year must be between 1 and 4'),
  body('cgpa').optional().isFloat({ min: 0, max: 10 }).withMessage('cgpa must be between 0 and 10'),
  body('dob').optional().isISO8601().withMessage('dob must be a date like 2004-05-26'),
  body('status').optional().isIn(['active', 'inactive']).withMessage('status must be active or inactive'),
];

module.exports = { handleValidation, idRule, createStudentRules, updateStudentRules };