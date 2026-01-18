import React from 'react';
import './EmployeeList.css';

const EmployeeList = ({ employees, pagination, onView, onEdit, onDelete, onPageChange, onLimitChange, loading }) => {
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading employees...</p>
      </div>
    );
  }

  if (employees.length === 0) {
    return (
      <div className="empty-state">
        <p>No employees found. Add your first employee!</p>
      </div>
    );
  }

  return (
    <div className="employee-list-container">
      <div className="table-wrapper">
        <table className="employee-table">
          <thead>
            <tr>
              <th>Employee No</th>
              <th>Name</th>
              <th>Salary</th>
              <th>Designation</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.empNo}>
                <td>{employee.empNo}</td>
                <td>{employee.empName}</td>
                <td>
                  $
                  {parseFloat(employee.salary).toLocaleString('en-US', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </td>
                <td>{employee.designation}</td>
                <td>
                  <div className="action-buttons">
                    <button className="btn btn-info btn-sm" onClick={() => onView(employee)}>
                      View
                    </button>
                    <button className="btn btn-success btn-sm" onClick={() => onEdit(employee)}>
                      Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => onDelete(employee.empNo)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {pagination && pagination.totalPages > 0 && (
        <div className="pagination-container">
          <div className="pagination-info">
            <span>
              Showing {(pagination.page - 1) * pagination.limit + 1} to {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} employees
            </span>
            <div className="pagination-limit">
              <label htmlFor="limit-select">Items per page:</label>
              <select id="limit-select" value={pagination.limit} onChange={(e) => onLimitChange(e.target.value)} className="limit-select">
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
              </select>
            </div>
          </div>

          <div className="pagination-buttons">
            <button className="btn btn-secondary btn-sm" onClick={() => onPageChange(1)} disabled={pagination.page === 1}>
              First
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => onPageChange(pagination.page - 1)} disabled={pagination.page === 1}>
              Previous
            </button>

            <span className="page-numbers">
              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
                .filter((page) => {
                  // Show first page, last page, current page, and pages around current
                  return page === 1 || page === pagination.totalPages || (page >= pagination.page - 1 && page <= pagination.page + 1);
                })
                .map((page, index, array) => {
                  // Add ellipsis if there's a gap
                  const prevPage = array[index - 1];
                  const showEllipsis = prevPage && page - prevPage > 1;

                  return (
                    <React.Fragment key={page}>
                      {showEllipsis && <span className="ellipsis">...</span>}
                      <button className={`btn btn-sm ${pagination.page === page ? 'btn-primary' : 'btn-secondary'}`} onClick={() => onPageChange(page)}>
                        {page}
                      </button>
                    </React.Fragment>
                  );
                })}
            </span>

            <button className="btn btn-secondary btn-sm" onClick={() => onPageChange(pagination.page + 1)} disabled={pagination.page === pagination.totalPages}>
              Next
            </button>
            <button className="btn btn-secondary btn-sm" onClick={() => onPageChange(pagination.totalPages)} disabled={pagination.page === pagination.totalPages}>
              Last
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeList;
