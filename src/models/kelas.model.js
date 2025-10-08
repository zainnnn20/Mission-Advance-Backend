const pool = require('../db/connection');

const getAllKelas = async () => {
    const [rows] = await pool.query('SELECT * FROM Kelas');
    return rows;
};

const getKelasById = async (id) => {
    const [rows] = await pool.query('SELECT * FROM Kelas WHERE class_id = ?', [id]);
    return rows[0];
};

const createKelas = async (kelasData) => {
    const { title, subtitle, tutor_id, category_id, price, image_url } = kelasData;
    const [result] = await pool.query(
        'INSERT INTO Kelas (title, subtitle, tutor_id, category_id, price, image_url) VALUES (?, ?, ?, ?, ?, ?)',
        [title, subtitle, tutor_id, category_id, price, image_url]
    );
    return getKelasById(result.insertId);
};

const updateKelas = async (id, kelasData) => {
    const { title, subtitle, price } = kelasData;
    const [result] = await pool.query(
        'UPDATE Kelas SET title = ?, subtitle = ?, price = ? WHERE class_id = ?',
        [title, subtitle, price, id]
    );
    if (result.affectedRows === 0) return null;
    return getKelasById(id);
};

const deleteKelas = async (id) => {
    const [result] = await pool.query('DELETE FROM Kelas WHERE class_id = ?', [id]);
    return result.affectedRows;
};

module.exports = {
    getAllKelas,
    getKelasById,
    createKelas,
    updateKelas,
    deleteKelas,
};