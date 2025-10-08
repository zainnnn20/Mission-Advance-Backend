require ('dotenv').config();

const config = {
    port: process.env.PORT || 3000,
    db: {
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_DATABASE || 'video_belajar',
        port:process.env.DB_PORT || 3306,
    },
};

console.log('Config loaded:', {
    port: config.port,
    db: {
        host: config.db.host,
        user: config.db.user,
        database:config.db.database,
        port: config.db.port,
    }
});

module.exports = config;