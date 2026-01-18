const employeeService = require('../services/employeeService');
const { validateEmployeeData } = require('../helpers/validationHelper');

// Get all employees with pagination
const getAllEmployees = async (req, res) => {
  try {
    // Get pagination parameters from query string, default to page 1 and limit 10
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    
    // Validate pagination parameters
    if (page < 1) {
      return res.status(400).json({
        success: false,
        message: 'Page number must be greater than 0'
      });
    }
    
    if (limit < 1 || limit > 100) {
      return res.status(400).json({
        success: false,
        message: 'Limit must be between 1 and 100'
      });
    }
    
    const result = await employeeService.getAllEmployees(page, limit);
    res.status(200).json({
      success: true,
      data: result.employees,
      pagination: result.pagination,
      message: 'Employees retrieved successfully'
    });
  } catch (error) {
    console.error('Error in getAllEmployees:', error.message);
    console.error('Stack:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Error retrieving employees',
      error: error.message
    });
  }
};

// Get employee by empNo
const getEmployeeByNo = async (req, res) => {
  try {
    const { empNo } = req.params;
    const employee = await employeeService.getEmployeeByNo(empNo);
    
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: employee,
      message: 'Employee retrieved successfully'
    });
  } catch (error) {
    console.error(`Error in getEmployeeByNo (empNo: ${req.params.empNo}):`, error.message);
    console.error('Stack:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Error retrieving employee',
      error: error.message
    });
  }
};

// Create new employee
const createEmployee = async (req, res) => {
  try {
    const { empNo, empName, salary, designation } = req.body;
    
    // Validate input
    const validation = validateEmployeeData({ empNo, empName, salary, designation });
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: validation.errors
      });
    }
    
    const employee = await employeeService.createEmployee({ empNo, empName, salary, designation });
    res.status(201).json({
      success: true,
      data: employee,
      message: 'Employee created successfully'
    });
  } catch (error) {
    console.error('Error in createEmployee:', error.message);
    if (error.code === 'ER_DUP_ENTRY') {
      console.warn(`Duplicate entry attempt for empNo: ${req.body.empNo}`);
      return res.status(409).json({
        success: false,
        message: 'Employee number already exists'
      });
    }
    console.error('Stack:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Error creating employee',
      error: error.message
    });
  }
};

// Update employee
const updateEmployee = async (req, res) => {
  try {
    const { empNo } = req.params;
    const { empName, salary, designation } = req.body;
    
    // Validate input (empNo not needed in body for update)
    const validation = validateEmployeeData({ empNo, empName, salary, designation }, true);
    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        errors: validation.errors
      });
    }
    
    const employee = await employeeService.updateEmployee(empNo, { empName, salary, designation });
    
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: employee,
      message: 'Employee updated successfully'
    });
  } catch (error) {
    console.error(`Error in updateEmployee (empNo: ${req.params.empNo}):`, error.message);
    console.error('Stack:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Error updating employee',
      error: error.message
    });
  }
};

// Delete employee
const deleteEmployee = async (req, res) => {
  try {
    const { empNo } = req.params;
    const deleted = await employeeService.deleteEmployee(empNo);
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Employee deleted successfully'
    });
  } catch (error) {
    console.error(`Error in deleteEmployee (empNo: ${req.params.empNo}):`, error.message);
    console.error('Stack:', error.stack);
    res.status(500).json({
      success: false,
      message: 'Error deleting employee',
      error: error.message
    });
  }
};

module.exports = {
  getAllEmployees,
  getEmployeeByNo,
  createEmployee,
  updateEmployee,
  deleteEmployee
};
