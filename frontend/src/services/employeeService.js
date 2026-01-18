import axios from 'axios';

// Use direct URL to avoid proxy issues - CORS is configured on backend
// Set REACT_APP_API_URL in .env if you need to change it
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000 // 10 second timeout
});

// Get all employees with pagination
export const getEmployees = async (page = 1, limit = 10) => {
  try {
    const response = await api.get('/employees', {
      params: {
        page: page,
        limit: limit
      }
    });
    return {
      employees: response.data.data,
      pagination: response.data.pagination
    };
  } catch (error) {
    throw error;
  }
};

// Get employee by empNo
export const getEmployeeByNo = async (empNo) => {
  try {
    const response = await api.get(`/employees/${empNo}`);
    return response.data.data;
  } catch (error) {
    throw error;
  }
};

// Create new employee
export const createEmployee = async (employeeData) => {
  try {
    console.log('Creating employee in service:', employeeData);
    const response = await api.post('/employees/create', employeeData);
    console.log('Response from createEmployee:', response.data);
    return response.data.data;
  } catch (error) {
    throw error;
  }
};

// Update employee
export const updateEmployee = async (empNo, employeeData) => {
  try {
    const response = await api.put(`/employees/update/${empNo}`, employeeData);
    return response.data.data;
  } catch (error) {
    throw error;
  }
};

// Delete employee
export const deleteEmployee = async (empNo) => {
  try {
    const response = await api.delete(`/employees/delete/${empNo}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};
