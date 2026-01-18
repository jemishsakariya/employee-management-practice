# Employee Management System

A full-stack employee management application built with Express.js (Backend) and React.js (Frontend) using MySQL database.

## Project Structure

```
employee-management/
├── backend/
│   ├── controllers/       # Request handlers
│   ├── services/          # Business logic
│   ├── routers/           # Route definitions
│   ├── helpers/           # Helper functions
│   ├── database/          # Database schema
│   ├── mysql.js          # Database connection
│   ├── index.js          # Server entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── services/      # API service calls
│   │   ├── App.js         # Main app component
│   │   └── index.js       # React entry point
│   └── package.json
└── README.md
```

## Features

- ✅ Create Employee
- ✅ Read/View All Employees
- ✅ Update Employee
- ✅ Delete Employee
- ✅ Modern and Responsive UI
- ✅ Form Validation
- ✅ Error Handling

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

## Database Setup

1. Make sure MySQL is running on your system
2. Open MySQL command line or MySQL Workbench
3. Run the SQL script to create the database and table:

```sql
-- Located in backend/database/schema.sql
CREATE DATABASE IF NOT EXISTS employee_db;

USE employee_db;

CREATE TABLE IF NOT EXISTS employee (
  empNo INT PRIMARY KEY,
  empName VARCHAR(100) NOT NULL,
  salary DECIMAL(10, 2) NOT NULL,
  designation VARCHAR(100) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure database connection in `.env` file:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=employee_db
PORT=3001
```

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The backend server will run on `http://localhost:3001`

## Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000` and automatically open in your browser.

## API Endpoints

### Base URL: `http://localhost:3001/api/employees`

- **GET** `/api/employees` - Get all employees
- **GET** `/api/employees/:empNo` - Get employee by number
- **POST** `/api/employees` - Create new employee
- **PUT** `/api/employees/:empNo` - Update employee
- **DELETE** `/api/employees/:empNo` - Delete employee

### Example API Request (Create Employee)

```javascript
POST http://localhost:3001/api/employees
Content-Type: application/json

{
  "empNo": 1,
  "empName": "John Doe",
  "salary": 50000.00,
  "designation": "Software Engineer"
}
```

## Usage

1. Start the MySQL database
2. Run the database schema script
3. Start the backend server (port 3001)
4. Start the frontend server (port 3000)
5. Open your browser and navigate to `http://localhost:3000`
6. Use the UI to perform CRUD operations on employees

## Technologies Used

### Backend
- Express.js - Web framework
- MySQL2 - MySQL driver
- CORS - Cross-origin resource sharing
- dotenv - Environment variables

### Frontend
- React.js - UI library
- Axios - HTTP client
- CSS3 - Styling

## Notes

- Make sure both servers are running simultaneously
- The frontend is configured to proxy API requests to the backend
- Employee number (empNo) must be unique
- All fields are required when creating/updating an employee
