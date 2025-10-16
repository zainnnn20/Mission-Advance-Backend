const {
    db
} = require('../db/connection.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const {
    v4: uuidv4
} = require('uuid');
const {
    sendVerificationEmail
} = require('../services/emailService');

const register = async (req, res) => {
    const {
        email,
        username,
        password,
        fullname
    } = req.body;
    if (!email || !username || !password || !fullname) {
        return res.status(400).json({
            message: 'Semua field wajib diisi'
        });
    }

    const trx = await db.transaction();
    try {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const verificationToken = uuidv4();
        const [newUserId] = await trx('User').insert({
            email: email,
            username: username,
            password_hash: hashedPassword,
            verification_token: verificationToken,
        });

        await trx('User_profile').insert({
            user_id: newUserId,
            full_name: fullname,
        });

        await sendVerificationEmail(email, verificationToken);
        await trx.commit();

        res.status(201).json({
            message: 'Registrasi berhasil. Silakan cek email Anda untuk verifikasi.',
            user: {
                user_id: newUserId,
                email: email
            },
        });
    } catch (err) {
        await trx.rollback();
        if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({
                message: 'Email atau Username sudah terdaftar.'
            });
        }
        res.status(500).json({
            status: 500,
            message: `Internal Server Error: ${err.message}`
        });
    }
};

const login = async (req, res) => {
    const {
        email,
        password
    } = req.body;
    try {
        const user = await db('User').where({
            email: email
        }).first();
        if (!user) {
            return res.status(401).json({
                message: 'Email atau password salah'
            });
        }
        if (!user.is_verified) {
            return res.status(403).json({
                message: 'Akun belum diverifikasi. Silakan cek email Anda.'
            });
        }
        const isMatch = await bcrypt.compare(password, user.password_hash);
        if (!isMatch) {
            return res.status(401).json({
                message: 'Email atau password salah'
            });
        }
        const payload = {
            user: {
                id: user.user_id
            }
        };
        const token = jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: '1h'
        });
        res.status(200).json({
            message: 'Login berhasil',
            token
        });
    } catch (err) {
        res.status(500).json({
            status: 500,
            message: `Internal Server Error: ${err.message}`
        });
    }
};

const verifyEmail = async (req, res) => {
    const {
        token
    } = req.query;
    try {
        const user = await db('User').where({
            verification_token: token
        }).first();
        if (!user) {
            return res.status(400).send('<h1>Token Verifikasi Tidak Valid</h1>');
        }
        await db('User').where({
            user_id: user.user_id
        }).update({
            is_verified: true,
            verification_token: null,
        });
        res.status(200).send('<h1>Email Berhasil Diverifikasi!</h1><p>Anda sekarang bisa login ke aplikasi.</p>');
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

module.exports = {
    register,
    login,
    verifyEmail,
};