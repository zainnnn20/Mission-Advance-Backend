const router = require('express').Router();
const KelasController = require('../controllers/kelas.controller');
const {
    verifyToken
} = require('../middleware/authMiddleware');

router.get('/', KelasController.getAllKelas);
router.get('/:id', KelasController.getKelasById);
router.post('/', verifyToken, KelasController.createKelas);
router.put('/:id', verifyToken, KelasController.updateKelas);
router.patch('/:id', verifyToken, KelasController.updateKelas);
router.delete('/:id', verifyToken, KelasController.deleteKelas);

module.exports = router;