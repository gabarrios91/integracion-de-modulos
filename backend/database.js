const mogoose = require('mongoose');

const URI = 'mongodb://localhost:27017/empleado';
mogoose.connect(URI)
    .then(db => console.log('Base de datos conectada'))
    .catch(err => console.error('Error de conexión',err));
module.exports = { mogoose };
