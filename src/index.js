const express = require('express');
const cors = require('cors');
const pool = require('./db');
const conductoresRoutes = require('./routes/conductores.routes');
const automovilesRoutes = require('./routes/automoviles.routes');

pool.query('SELECT NOW()', (err, res) => {
    if (err) {
        console.log('❌ Error conectando a PostgreSQL');
        console.log(err);
    } else {
        console.log('✅ PostgreSQL conectado');
    }
});

const app = express();

// middlewares
app.use(cors());
app.use(express.json());
app.use('/', conductoresRoutes);
app.use('/', automovilesRoutes);

// ruta de prueba
app.get('/', (req, res) => {
    res.send('API de Conductores funcionando');
});

// levantar servidor
app.listen(3000, () => {
    console.log('Servidor escuchando en puerto 3000');
});