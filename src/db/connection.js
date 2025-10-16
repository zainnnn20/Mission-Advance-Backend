// src/db/connection.js
require('dotenv').config();
const knex = require('knex');
const config = require('../config');

const knexConfig = {
    client: 'mysql2',
    connection: {
        host: config.db.host,
        user: config.db.user,
        password: config.db.password,
        database: config.db.database,
        port: config.db.port,
    },
    pool: {
        min: 2,
        max: 10,
    },
};

const db = knex(knexConfig);

const testConnection = async () => {
    try {
        await db.raw('SELECT 1');
        console.log('✅ Koneksi database berhasil!');
    } catch (err) {
        console.error('❌ Gagal terhubung ke database:', err.message);
    }
};

module.exports = {
    db,
    testConnection,
};