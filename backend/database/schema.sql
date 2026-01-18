-- Create database
CREATE DATABASE IF NOT EXISTS employee_db;

  USE employee_db;

-- Create employee table
CREATE TABLE IF NOT EXISTS employee (
  empNo INT PRIMARY KEY,
  empName VARCHAR(100) NOT NULL,
  salary DECIMAL(10, 2) NOT NULL,
  designation VARCHAR(100) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample data (optional)
INSERT INTO employee (empNo, empName, salary, designation) VALUES
(1, 'John Doe', 50000.00, 'Software Engineer'),
(2, 'Jane Smith', 60000.00, 'Senior Developer'),
(3, 'Bob Johnson', 55000.00, 'Project Manager')
ON DUPLICATE KEY UPDATE empName=empName;
