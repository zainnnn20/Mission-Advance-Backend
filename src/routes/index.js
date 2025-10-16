const express = require('express');
const router = express.Router();
const userRoutes = require('./userRoutes');
const uploadRoutes = require('./uploadRoutes');
const kelasRoutes = require('./kelas.route');

router.use('/', userRoutes); 
router.use('/upload', uploadRoutes);
router.use('/kelas', kelasRoutes);

module.exports = router;