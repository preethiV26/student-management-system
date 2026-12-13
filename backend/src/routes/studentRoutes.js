const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const {
  handleValidation,
  idRule,
  createStudentRules,
  updateStudentRules,
} = require('../middleware/studentValidator');

router.post('/', createStudentRules, handleValidation, studentController.createStudent);
router.get('/', studentController.getAllStudents);
router.get('/:id', idRule, handleValidation, studentController.getStudentById);
router.put('/:id', idRule, updateStudentRules, handleValidation, studentController.updateStudent);
router.delete('/:id', idRule, handleValidation, studentController.deleteStudent);

module.exports = router;