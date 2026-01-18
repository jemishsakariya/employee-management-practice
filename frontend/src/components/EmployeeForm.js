import React, { useState, useEffect } from 'react';
import './EmployeeForm.css';

const EmployeeForm = ({ employee, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    empNo: '',
    empName: '',
    salary: '',
    designation: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (employee) {
      setFormData({
        empNo: employee.empNo || '',
        empName: employee.empName || '',
        salary: employee.salary || '',
        designation: employee.designation || ''
      });
    } else {
      setFormData({
        empNo: '',
        empName: '',
        salary: '',
        designation: ''
      });
    }
    setErrors({});
  }, [employee]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!employee && (!formData.empNo || formData.empNo.trim() === '')) {
      newErrors.empNo = 'Employee number is required';
    } else if (!employee && isNaN(formData.empNo)) {
      newErrors.empNo = 'Employee number must be a number';
    }

    if (!formData.empName || formData.empName.trim() === '') {
      newErrors.empName = 'Employee name is required';
    } else if (formData.empName.trim().length < 2) {
      newErrors.empName = 'Employee name must be at least 2 characters';
    }

    if (!formData.salary || formData.salary.trim() === '') {
      newErrors.salary = 'Salary is required';
    } else if (isNaN(formData.salary) || parseFloat(formData.salary) < 0) {
      newErrors.salary = 'Salary must be a valid positive number';
    }

    if (!formData.designation || formData.designation.trim() === '') {
      newErrors.designation = 'Designation is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const submitData = employee 
        ? { empName: formData.empName, salary: formData.salary, designation: formData.designation }
        : { empNo: parseInt(formData.empNo), empName: formData.empName, salary: parseFloat(formData.salary), designation: formData.designation };
      onSubmit(submitData);
    }
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <h2>{employee ? 'Edit Employee' : 'Add New Employee'}</h2>
      </div>
      <form onSubmit={handleSubmit} className="employee-form">
        {!employee && (
          <div className="form-group">
            <label htmlFor="empNo">Employee Number *</label>
            <input
              type="text"
              id="empNo"
              name="empNo"
              value={formData.empNo}
              onChange={handleChange}
              className={errors.empNo ? 'error' : ''}
              placeholder="Enter employee number"
            />
            {errors.empNo && <span className="error-message">{errors.empNo}</span>}
          </div>
        )}

        {employee && (
          <div className="form-group">
            <label htmlFor="empNo">Employee Number</label>
            <input
              type="text"
              id="empNo"
              name="empNo"
              value={formData.empNo}
              disabled
              className="disabled"
            />
          </div>
        )}

        <div className="form-group">
          <label htmlFor="empName">Employee Name *</label>
          <input
            type="text"
            id="empName"
            name="empName"
            value={formData.empName}
            onChange={handleChange}
            className={errors.empName ? 'error' : ''}
            placeholder="Enter employee name"
          />
          {errors.empName && <span className="error-message">{errors.empName}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="salary">Salary *</label>
          <input
            type="number"
            id="salary"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            className={errors.salary ? 'error' : ''}
            placeholder="Enter salary"
            step="0.01"
            min="0"
          />
          {errors.salary && <span className="error-message">{errors.salary}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="designation">Designation *</label>
          <input
            type="text"
            id="designation"
            name="designation"
            value={formData.designation}
            onChange={handleChange}
            className={errors.designation ? 'error' : ''}
            placeholder="Enter designation"
          />
          {errors.designation && <span className="error-message">{errors.designation}</span>}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {employee ? 'Update Employee' : 'Create Employee'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeForm;
