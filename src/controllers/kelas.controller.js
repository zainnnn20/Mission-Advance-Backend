const KelasModel = require('../models/kelas.model');

const formatPrice = (kelas) => {
    if (!kelas) return null;
    return {
        ...kelas,
        price: new Intl.NumberFormat('id-ID').format(kelas.price)
    };
};

const getAllKelas = async (req, res) => {
    try {
        const kelasList = await KelasModel.getAllKelas(req.query);

        const formattedList = kelasList.map(formatPrice);
        res.status(200).json({
            status: 200,
            message: "Berhasil mendapatkan semua kelas",
            data: formattedList
        });
    } catch (err) {
        res.status(500).json({
            status: 500,
            message: `Internal Server Error: ${err.message}`
        });
    }
};

const getKelasById = async (req, res) => {
    try {
        const {
            id
        } = req.params;
        const kelas = await KelasModel.getKelasById(id);
        if (!kelas) {
            return res.status(404).json({
                status: 404,
                message: 'Kelas tidak ditemukan'
            });
        }
        const formattedKelas = formatPrice(kelas);
        res.status(200).json({
            status: 200,
            message: "Berhasil mendapatkan kelas",
            data: formattedKelas
        });
    } catch (err) {
        res.status(500).json({
            status: 500,
            message: `Internal Server Error: ${err.message}`
        });
    }
};

const createKelas = async (req, res) => {
    try {
        const newKelas = await KelasModel.createKelas(req.body);
        const formattedKelas = formatPrice(newKelas);
        res.status(201).json({
            status: 201,
            message: "Kelas berhasil dibuat",
            data: formattedKelas
        });
    } catch (err) {
        res.status(500).json({
            status: 500,
            message: `Internal Server Error: ${err.message}`
        });
    }
};

const updateKelas = async (req, res) => {
    try {
        const {
            id
        } = req.params;
        const kelasExist = await KelasModel.getKelasById(id);
        if (!kelasExist) {
            return res.status(404).json({
                status: 404,
                message: 'Kelas tidak ditemukan'
            });
        }
        const updatedKelas = await KelasModel.updateKelas(id, req.body);
        const formattedKelas = formatPrice(updatedKelas);
        res.status(200).json({
            status: 200,
            message: "Kelas berhasil diperbarui",
            data: formattedKelas
        });
    } catch (err) {
        res.status(500).json({
            status: 500,
            message: `Internal Server Error: ${err.message}`
        });
    }
};

const deleteKelas = async (req, res) => {
    try {
        const {
            id
        } = req.params;
        const result = await KelasModel.deleteKelas(id);
        if (result === 0) {
            return res.status(404).json({
                status: 404,
                message: 'Kelas tidak ditemukan'
            });
        }
        res.status(200).json({
            status: 200,
            message: `Kelas dengan id ${id} berhasil dihapus.`
        });
    } catch (err) {
        res.status(500).json({
            status: 500,
            message: `Internal Server Error: ${err.message}`
        });
    }
};

module.exports = {
    getAllKelas,
    getKelasById,
    createKelas,
    updateKelas,
    deleteKelas,
};