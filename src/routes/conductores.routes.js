const express = require('express');
const router = express.Router();
const pool = require('../db');

// obtener todos los conductores
router.get('/conductores', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM conductores');
        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener conductores' });
    }
});

// conductores menores de cierta edad sin automovil
router.get('/conductoressinauto', async (req, res) => {
    try {
        const edad = parseInt(req.query.edad);

        const result = await pool.query(
            `SELECT c.*
             FROM conductores c
             WHERE c.edad < $1
             AND NOT EXISTS (
                 SELECT 1
                 FROM automoviles a
                 WHERE a.nombre_conductor = c.nombre
             )`,
            [edad]
        );

        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error en la consulta' });
    }
});

// conductores sin automovil y autos sin conductor
router.get('/solitos', async (req, res) => {
    try {

        const conductores = await pool.query(`
            SELECT c.*
            FROM conductores c
            LEFT JOIN automoviles a
            ON a.nombre_conductor = c.nombre
            WHERE a.nombre_conductor IS NULL
        `);

        const autos = await pool.query(`
            SELECT a.*
            FROM automoviles a
            LEFT JOIN conductores c
            ON a.nombre_conductor = c.nombre
            WHERE c.nombre IS NULL
        `);

        res.json({
            conductores_sin_auto: conductores.rows,
            autos_sin_conductor: autos.rows
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error en la consulta' });
    }
});

module.exports = router;