const router = require('express').Router();
const KelasController = require('../controllers/kelas.controller');

// GET /api/kelas
router.get('/', KelasController.getAllKelas);

// GET /api/kelas/:id
router.get('/:id', KelasController.getKelasById);

// POST /api/kelas
router.post('/', KelasController.createKelas);

// PUT /api/kelas/:id
router.put('/:id', KelasController.updateKelas);

// PATCH /api/kelas/:id
router.patch('/:id', KelasController.updateKelas);

// DELETE /api/kelas/:id
router.delete('/:id', KelasController.deleteKelas);

module.exports = router;