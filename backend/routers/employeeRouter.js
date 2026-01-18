const express = require('express');
const router = express.Router();
const employeeController = require('../controllers/employeeController');

// CRUD Routes
router.get('/', employeeController.getAllEmployees);
router.get('/:empNo', employeeController.getEmployeeByNo);
router.post('/create', employeeController.createEmployee);
router.put('/update/:empNo', employeeController.updateEmployee);
router.delete('/delete/:empNo', employeeController.deleteEmployee);

module.exports = router;
