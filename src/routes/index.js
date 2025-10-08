const router = require('express').Router();
const kelasRoutes = require('./kelas.route');

router.use('/kelas', kelasRoutes);

module.exports = router;