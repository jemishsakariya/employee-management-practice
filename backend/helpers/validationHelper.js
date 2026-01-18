// Validate employee data
const validateEmployeeData = (data, isUpdate = false) => {
  const errors = [];
  
  if (!isUpdate) {
    if (!data.empNo || data.empNo.toString().trim() === '') {
      errors.push('Employee number is required');
    } else if (isNaN(data.empNo)) {
      errors.push('Employee number must be a number');
    }
  }
  
  if (!data.empName || data.empName.trim() === '') {
    errors.push('Employee name is required');
  } else if (data.empName.trim().length < 2) {
    errors.push('Employee name must be at least 2 characters');
  }
  
  if (!data.salary || data.salary.toString().trim() === '') {
    errors.push('Salary is required');
  } else if (isNaN(data.salary) || parseFloat(data.salary) < 0) {
    errors.push('Salary must be a valid positive number');
  }
  
  if (!data.designation || data.designation.trim() === '') {
    errors.push('Designation is required');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

module.exports = {
  validateEmployeeData
};
