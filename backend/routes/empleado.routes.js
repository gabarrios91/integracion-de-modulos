const express = require('express');
const router = express.Router();
const empleadoCtrl = require('../controllers/empleado.controller'); 
// Rutas para empleados
router.get('/', empleadoCtrl.getEmpleados);
router.post('/', empleadoCtrl.createEmpleado);
router.get('/:id', empleadoCtrl.getEmpleadoById);
router.put('/:id', empleadoCtrl.updateEmpleadoById);
router.delete('/:id', empleadoCtrl.deleteEmpleadoById);

module.exports = router;