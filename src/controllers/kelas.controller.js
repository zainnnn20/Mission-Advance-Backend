const KelasModel = require('../models/kelas.model');

const getAllKelas = async (req, res) => {
      try {
        const kelas = await KelasModel.getAllKelas();
        const numberFormatter = new Intl.NumberFormat('id-ID');
        const formattedData = kelas.map(item => {
            return {
                ...item, 
                price: numberFormatter.format(parseFloat(item.price)) 
            };
        });
        res.status(200).json({ status: 200, data: formattedData });

    } catch (err) {
        res.status(500).json({ status: 500, message: `Internal Server Error: ${err.message}` });
    }
};

const getKelasById = async (req, res) => {
    try {
        const { id } = req.params;
        const kelas = await KelasModel.getKelasById(id);
        if (!kelas) {
            return res.status(404).json({ status: 404, message: 'Kelas not found' });
        }
        res.status(200).json({ status: 200, data: kelas });
    } catch (err) {
        res.status(500).json({ status: 500, message: `Internal Server Error: ${err.message}` });
    }
};

const createKelas = async (req, res) => {
    try {
        const newKelas = await KelasModel.createKelas(req.body);
        res.status(201).json({ status: 201, data: newKelas });
    } catch (err) {
        res.status(500).json({ status: 500, message: `Internal Server Error: ${err.message}` });
    }
};

const updateKelas = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedKelas = await KelasModel.updateKelas(id, req.body);
        if (!updatedKelas) {
            return res.status(404).json({ status: 404, message: 'Kelas not found' });
        }
        res.status(200).json({ status: 200, data: updatedKelas });
    } catch (err) {
        res.status(500).json({ status: 500, message: `Internal Server Error: ${err.message}` });
    }
};

const deleteKelas = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await KelasModel.deleteKelas(id);
        if (result === 0) {
            return res.status(404).json({ status: 404, message: 'Kelas not found' });
        }
        res.status(200).json({ status: 200, message: `Kelas with id ${id} deleted successfully.` });
    } catch (err) {
        res.status(500).json({ status: 500, message: `Internal Server Error: ${err.message}` });
    }
};

module.exports = {
    getAllKelas,
    getKelasById,
    createKelas,
    updateKelas,
    deleteKelas,
};