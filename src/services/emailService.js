const { text } = require('express');
const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
   host:'smtp.gmail.com',
   service: 'gmail',
   auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
   }
});

/**
 * @param {string} email 
 * @param {string} token 
*/


const sendVerificationEmail = async (email, token) => {
    const verificationLink= `http://localhost:3000/api/verify-email?token=${token}`;

    const mailOptions = {
        from: '"EduCourse App" <no-reply@educourse.com>',
        to: email,
        subject: 'Verifikasi Akun Educourse Anda',
        text:`
        Selamat Datang di VideoBelajar!
        Terima kasih telah mendaftar. Untuk mengaktifkan akun Anda, silahkan salin dan tempel link di bawah ini ke brwoser Anda:
        ${verificationLink}

        Jika Anda tidak merasa mendaftar, abaikan saja email ini.

        Terima Kasih,
        Tim VideoBelajar
        `
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log('Email verifikasi (teks) telah terkirim ke:', email);
    } catch (error) {
        console.error('Gagal mengirim email verfikasi:', error);
    }
};

module.exports = {sendVerificationEmail};