const studentModel = require('../models/studentModel');

const createStudent = async (req, res) => {
  try {
    const { roll_number, name, email, department, year } = req.body;

    if (!roll_number || !name || !email || !department || !year) {
      return res.status(400).json({
        success: false,
        message: 'roll_number, name, email, department and year are required',
      });
    }

    const id = await studentModel.createStudent(req.body);

    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: { id },
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        message: 'Roll number or email already exists',
      });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};
const getAllStudents = async (req, res) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100);

    const { rows, total } = await studentModel.getAllStudents({
      search: req.query.search,
      department: req.query.department,
      year: req.query.year,
      status: req.query.status,
      sortBy: req.query.sortBy,
      order: req.query.order,
      page,
      limit,
    });

    res.status(200).json({
      success: true,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
      count: rows.length,
      data: rows,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getStudentById = async (req, res) => {
  try {
    const student = await studentModel.getStudentById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    res.status(200).json({ success: true, data: student });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
const updateStudent = async (req, res) => {
  try {
    const affected = await studentModel.updateStudent(req.params.id, req.body);

    if (affected === null) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields to update',
      });
    }

    if (affected === 0) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    const updated = await studentModel.getStudentById(req.params.id);
    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: updated,
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        message: 'Roll number or email already exists',
      });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};
const deleteStudent = async (req, res) => {
  try {
    const affected = await studentModel.deleteStudent(req.params.id);

    if (affected === 0) {
      return res.status(404).json({
        success: false,
        message: 'Student not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Student deleted successfully',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { createStudent, getAllStudents, getStudentById, updateStudent, deleteStudent };