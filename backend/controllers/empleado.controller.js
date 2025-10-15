const Empleado = require('../models/empleado');

const empleadoCtrl = {};
// obtener todos los empleados
empleadoCtrl.getEmpleados = async (req, res) => {
    try {
    const empleados = await Empleado.find();
    res.json(empleados);
} catch (error) {
    res.status(500).json({message: 'Error al obtener empleados'});
}   
};

// crear un nuevo empleado
empleadoCtrl.createEmpleado = async (req, res) => {
    try {
    const empleado = new Empleado(req.body);
    await empleado.save();
    res.json({message: 'Empleado creado'});
} catch (error) {
    res.status(400).json({message: 'Error al crear empleado'});
}   
};
// obtener un empleado por id
empleadoCtrl.getEmpleadoById = async (req, res) => {
    try {
    const empleado = await Empleado.findById(req.params.id);
    if (!empleado) {
        return res.status(404).json({message: 'Empleado no encontrado'});
    }
    res.json(empleado);
 } catch (error) {
    res.status(500).json({message: 'Error al obtener empleado'});
 }

};
// actualizar un empleado
empleadoCtrl.updateEmpleadoById = async (req, res) => {
    try {
        const {id} = req.params;
        const empleadoActualizado = {
            name: req.body.name,
            postion: req.body.postion,
            office: req.body.office,
            salary: req.body.salary
        };
        const empleado = await Empleado.findByIdAndUpdate(id, {$set: empleadoActualizado}, {new: true});
        } catch (error) {
            return res.status(400).json({message: 'Error al actualizar empleado'});
        }
    

};

// eliminar un empleado
empleadoCtrl.deleteEmpleadoById = async (req, res) => {
    try {
        await Empleado.findByIdAndDelete(req.params.id);
        res.json({message: 'Empleado eliminado'});
    } catch (error) {
        res.status(500).json({message: 'Error al eliminar empleado'});
    }
};

module.exports = empleadoCtrl;

