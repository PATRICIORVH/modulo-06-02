const express = require('express');
const router = express.Router();
const pool = require('../db');

// obtener todos los automoviles
router.get('/automoviles', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM automoviles');
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener automoviles' });
    }
});

// obtener auto por patente con su conductor
router.get('/auto', async (req, res) => {
    try {

        const { patente } = req.query;

        const result = await pool.query(`
            SELECT a.marca, a.patente, c.nombre, c.edad
            FROM automoviles a
            LEFT JOIN conductores c
            ON a.nombre_conductor = c.nombre
            WHERE a.patente = $1
        `, [patente]);

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Automóvil no encontrado' });
        }

        res.json(result.rows[0]);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener automóvil' });
    }
});

// autos cuya patente comienza con una letra
router.get('/autos', async (req, res) => {
    try {

        const { iniciopatente } = req.query;

        const result = await pool.query(`
            SELECT a.marca, a.patente, c.nombre, c.edad
            FROM automoviles a
            LEFT JOIN conductores c
            ON a.nombre_conductor = c.nombre
            WHERE a.patente ILIKE $1
        `, [iniciopatente + '%']);

        res.json(result.rows);

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error en la consulta' });
    }
});

module.exports = router;