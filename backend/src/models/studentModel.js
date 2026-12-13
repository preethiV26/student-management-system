const pool = require('../config/db');

const createStudent = async (student) => {
  const { roll_number, name, email, phone, department, year, cgpa, dob } = student;

  const [result] = await pool.query(
    `INSERT INTO students (roll_number, name, email, phone, department, year, cgpa, dob)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [roll_number, name, email, phone, department, year, cgpa, dob]
  );

  return result.insertId;
};
const getAllStudents = async ({ search, department, year, status, sortBy, order, page, limit }) => {
  const conditions = ['is_deleted = 0'];
  const params = [];

  if (search) {
    conditions.push('(name LIKE ? OR email LIKE ? OR roll_number LIKE ?)');
    const like = `%${search}%`;
    params.push(like, like, like);
  }
  if (department) {
    conditions.push('department = ?');
    params.push(department);
  }
  if (year) {
    conditions.push('year = ?');
    params.push(year);
  }
  if (status) {
    conditions.push('status = ?');
    params.push(status);
  }

  const where = conditions.join(' AND ');

  const sortable = ['id', 'name', 'cgpa', 'year', 'department', 'created_at'];
  const sortColumn = sortable.includes(sortBy) ? sortBy : 'id';
  const sortOrder = String(order).toLowerCase() === 'asc' ? 'ASC' : 'DESC';

  const offset = (page - 1) * limit;

  const [rows] = await pool.query(
    `SELECT * FROM students WHERE ${where} ORDER BY ${sortColumn} ${sortOrder} LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );

  const [[{ total }]] = await pool.query(
    `SELECT COUNT(*) AS total FROM students WHERE ${where}`,
    params
  );

  return { rows, total };
};

const getStudentById = async (id) => {
  const [rows] = await pool.query(
    'SELECT * FROM students WHERE id = ? AND is_deleted = 0',
    [id]
  );
  return rows[0];
};
const updateStudent = async (id, student) => {
  const allowed = ['roll_number', 'name', 'email', 'phone', 'department', 'year', 'cgpa', 'dob', 'status'];
  const fields = Object.keys(student).filter((key) => allowed.includes(key));

  if (fields.length === 0) return null;

  const setClause = fields.map((field) => `${field} = ?`).join(', ');
  const values = fields.map((field) => student[field]);

  const [result] = await pool.query(
    `UPDATE students SET ${setClause} WHERE id = ? AND is_deleted = 0`,
    [...values, id]
  );
  return result.affectedRows;
};
const deleteStudent = async (id) => {
  const [result] = await pool.query(
    'UPDATE students SET is_deleted = 1 WHERE id = ? AND is_deleted = 0',
    [id]
  );
  return result.affectedRows;
};
module.exports = { createStudent, getAllStudents, getStudentById, updateStudent, deleteStudent };