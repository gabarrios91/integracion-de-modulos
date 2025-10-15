const mogoose = require('mongoose');
const { Schema } = mogoose;

const EmpleadoSchema = new Schema({
    name: { type: String, required: true },
    postion: { type: String, required: true },
    office: { type: String, required: true },
    salary: { type: Number, required: true }
});

module.exports = mogoose.model('Empleado', EmpleadoSchema);