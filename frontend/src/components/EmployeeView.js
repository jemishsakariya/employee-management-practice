import React from 'react';
import './EmployeeView.css';

const EmployeeView = ({ employee, onClose, onEdit }) => {
  if (!employee) {
    return null;
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="view-modal-overlay" onClick={onClose}>
      <div className="view-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="view-modal-header">
          <h2>Employee Details</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <div className="view-modal-body">
          <div className="view-field">
            <label>Employee Number</label>
            <div className="view-value">{employee.empNo}</div>
          </div>
          
          <div className="view-field">
            <label>Employee Name</label>
            <div className="view-value">{employee.empName}</div>
          </div>
          
          <div className="view-field">
            <label>Salary</label>
            <div className="view-value">
              ${parseFloat(employee.salary).toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
              })}
            </div>
          </div>
          
          <div className="view-field">
            <label>Designation</label>
            <div className="view-value">{employee.designation}</div>
          </div>
          
          {employee.createdAt && (
            <div className="view-field">
              <label>Created At</label>
              <div className="view-value">{formatDate(employee.createdAt)}</div>
            </div>
          )}
          
          {employee.updatedAt && (
            <div className="view-field">
              <label>Last Updated</label>
              <div className="view-value">{formatDate(employee.updatedAt)}</div>
            </div>
          )}
        </div>
        
        <div className="view-modal-footer">
          <button className="btn btn-primary" onClick={() => onEdit(employee)}>
            Edit Employee
          </button>
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeView;
