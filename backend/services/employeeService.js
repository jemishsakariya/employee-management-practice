const pool = require('../mysql');
require('dotenv').config();

// Get all employees with pagination
const getAllEmployees = async (page = 1, limit = 10) => {
  try {
    // Calculate offset
    const offset = (page - 1) * limit;

    // Get total count
    const [countResult] = await pool.execute('SELECT COUNT(*) as total FROM employee');
    const total = countResult[0].total;

    // Get paginated employees
    const [rows] = await pool.query('SELECT * FROM employee ORDER BY empNo LIMIT ? OFFSET ?', [limit, offset]);

    return {
      employees: rows,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: total,
        totalPages: Math.ceil(total / limit),
      },
    };
  } catch (error) {
    // Enhanced error logging for database issues
    if (error.code === 'ER_BAD_DB_ERROR') {
      throw new Error(`Database '${process.env.DB_NAME || 'employee_db'}' does not exist. Please run the schema.sql script.`);
    } else if (error.code === 'ER_NO_SUCH_TABLE') {
      throw new Error("Table 'employee' does not exist. Please run the schema.sql script.");
    } else if (error.code === 'ECONNREFUSED' || error.code === 'ETIMEDOUT') {
      throw new Error('Cannot connect to MySQL database. Make sure MySQL server is running.');
    }
    throw error;
  }
};

// Get employee by empNo
const getEmployeeByNo = async (empNo) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM employee WHERE empNo = ?', [empNo]);
    return rows[0] || null;
  } catch (error) {
    throw error;
  }
};

// Create new employee
const createEmployee = async ({ empNo, empName, salary, designation }) => {
  try {
    const [result] = await pool.execute('INSERT INTO employee (empNo, empName, salary, designation) VALUES (?, ?, ?, ?)', [empNo, empName, salary, designation]);

    return await getEmployeeByNo(empNo);
  } catch (error) {
    throw error;
  }
};

// Update employee
const updateEmployee = async (empNo, { empName, salary, designation }) => {
  try {
    const [result] = await pool.execute('UPDATE employee SET empName = ?, salary = ?, designation = ? WHERE empNo = ?', [empName, salary, designation, empNo]);

    if (result.affectedRows === 0) {
      return null;
    }

    return await getEmployeeByNo(empNo);
  } catch (error) {
    throw error;
  }
};

// Delete employee
const deleteEmployee = async (empNo) => {
  try {
    const [result] = await pool.execute('DELETE FROM employee WHERE empNo = ?', [empNo]);

    return result.affectedRows > 0;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  getAllEmployees,
  getEmployeeByNo,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};
