import React, { useState, useEffect } from 'react';
import './App.css';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import EmployeeView from './components/EmployeeView';
import { getEmployees, getEmployeeByNo, createEmployee, updateEmployee, deleteEmployee } from './services/employeeService';

function App() {
  const [employees, setEmployees] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [currentLimit, setCurrentLimit] = useState(10);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [viewingEmployee, setViewingEmployee] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Fetch all employees on component mount and when page/limit changes
  useEffect(() => {
    fetchEmployees(currentPage, currentLimit);
  }, [currentPage, currentLimit]);

  const fetchEmployees = async (page = 1, limit = 10) => {
    try {
      setLoading(true);
      const result = await getEmployees(page, limit);
      setEmployees(result.employees);
      setPagination(result.pagination);
    } catch (error) {
      showMessage('error', 'Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  const handleLimitChange = (newLimit) => {
    setCurrentLimit(parseInt(newLimit));
    setCurrentPage(1); // Reset to first page when limit changes
  };

  const handleCreate = async (employeeData) => {
    try {
      console.log('Creating employee:', employeeData);
      await createEmployee(employeeData);
      showMessage('success', 'Employee created successfully!');
      setShowForm(false);
      fetchEmployees(pagination.page, pagination.limit);
    } catch (error) {
      showMessage('error', error.response?.data?.message || 'Failed to create employee');
    }
  };

  const handleUpdate = async (empNo, employeeData) => {
    try {
      await updateEmployee(empNo, employeeData);
      showMessage('success', 'Employee updated successfully!');
      setEditingEmployee(null);
      setShowForm(false);
      fetchEmployees(pagination.page, pagination.limit);
    } catch (error) {
      showMessage('error', error.response?.data?.message || 'Failed to update employee');
    }
  };

  const handleDelete = async (empNo) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await deleteEmployee(empNo);
        showMessage('success', 'Employee deleted successfully!');
        // If current page becomes empty after deletion, go to previous page
        const currentPage = pagination.page;
        const shouldGoToPrevPage = employees.length === 1 && currentPage > 1;
        if (shouldGoToPrevPage) {
          setPagination(prev => ({ ...prev, page: currentPage - 1 }));
        } else {
          fetchEmployees(pagination.page, pagination.limit);
        }
      } catch (error) {
        showMessage('error', error.response?.data?.message || 'Failed to delete employee');
      }
    }
  };

  const handleView = async (employee) => {
    try {
      // Fetch fresh data from API
      const employeeData = await getEmployeeByNo(employee.empNo);
      setViewingEmployee(employeeData);
    } catch (error) {
      showMessage('error', error.response?.data?.message || 'Failed to fetch employee details');
    }
  };

  const handleCloseView = () => {
    setViewingEmployee(null);
  };

  const handleEdit = (employee) => {
    setEditingEmployee(employee);
    setViewingEmployee(null); // Close view if open
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditingEmployee(null);
    setShowForm(false);
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => {
      setMessage({ type: '', text: '' });
    }, 3000);
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>Employee Management System</h1>
          {!showForm && (
            <button className="btn btn-primary" onClick={() => setShowForm(true)}>
              Add New Employee
            </button>
          )}
        </header>

        {message.text && (
          <div className={`message message-${message.type}`}>
            {message.text}
          </div>
        )}

        {showForm ? (
          <EmployeeForm
            employee={editingEmployee}
            onSubmit={editingEmployee ? 
              (data) => handleUpdate(editingEmployee.empNo, data) : 
              handleCreate
            }
            onCancel={handleCancel}
          />
        ) : (
          <EmployeeList
            employees={employees}
            pagination={pagination}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onPageChange={handlePageChange}
            onLimitChange={handleLimitChange}
            loading={loading}
          />
        )}

        {viewingEmployee && (
          <EmployeeView
            employee={viewingEmployee}
            onClose={handleCloseView}
            onEdit={handleEdit}
          />
        )}
      </div>
    </div>
  );
}

export default App;
