const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const app = express();
const {mogoose} = require('./database');

// Settings
app.set('port', process.env.PORT || 3000);

// Middlewares

app.use(morgan('dev'));
app.use(express.json());
app.use(cors({ origin: 'http://localhost:4200' }));

// Routes
app.use('/api/empleado', require('./routes/empleado.routes'));

// Starting the server
app.listen(app.get('port'), () => {
    console.log(`Servidor activo en puerto ${app.get('port')}`);
});
