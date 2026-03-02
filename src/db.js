const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: '127.0.0.1',
    password: '1234',
    database: 'conductores_db',
    port: 2807,
});

module.exports = pool;