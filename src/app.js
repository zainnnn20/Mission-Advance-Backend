require('dotenv').config();
const express = require('express');
const config = require('./config');
const allRoutes = require('./routes');
const {
    testConnection
} = require('./db/connection');

const app = express();

app.use(express.json());
app.use(express.urlencoded({
    extended: true
}));

app.use('/api', allRoutes);

const PORT = config.port;

app.listen(PORT, () => {
    console.log(`Server berjalan di port ${PORT}`);
    testConnection();
});