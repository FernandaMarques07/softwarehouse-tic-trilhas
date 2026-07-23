'use strict';

const express = require('express');
const router = express.Router();
const EmployeeController = require('../controllers/employee');

router.get('/', EmployeeController.index);
router.get('/:id', EmployeeController.show);
router.post('/', EmployeeController.store);
router.put('/:id', EmployeeController.update);
router.delete('/:id', EmployeeController.delete);

module.exports = router;