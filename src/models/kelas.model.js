const {
    db
} = require('../db/connection.js');

const TABLE_NAME = 'Kelas';

const KelasModel = {
    getAllKelas: (queries) => {
        let queryBuilder = db(TABLE_NAME)
            .select('Kelas.*', 'Kategori.category_name')
            .leftJoin('Kategori', 'Kelas.category_id', 'Kategori.category_id');

        if (queries.filter) {
            queryBuilder = queryBuilder.where('Kategori.category_name', queries.filter);
        }

        if (queries.search) {
            queryBuilder = queryBuilder.where('Kelas.title', 'like', `%${queries.search}%`);
        }

        if (queries.sort) {
            const [sortBy, order] = queries.sort.split(':'); // format: 'price:asc' atau 'date:desc'
            if (['asc', 'desc'].includes(order.toLowerCase())) {
                queryBuilder = queryBuilder.orderBy(sortBy, order);
            }
        }

        return queryBuilder;
    },

    getKelasById: (id) => {
        return db(TABLE_NAME).where('class_id', id).first();
    },

    createKelas: async (kelasData) => {
        const [newId] = await db(TABLE_NAME).insert(kelasData);
        return db(TABLE_NAME).where('class_id', newId).first();
    },

    updateKelas: async (id, kelasData) => {
        await db(TABLE_NAME).where('class_id', id).update(kelasData);
        return db(TABLE_NAME).where('class_id', id).first();
    },

    deleteKelas: (id) => {
        return db(TABLE_NAME).where('class_id', id).del();
    }
};

module.exports = KelasModel;