SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS `Sesi_Kuis_Pengguna`;
DROP TABLE IF EXISTS `Pilihan_Jawaban`;
DROP TABLE IF EXISTS `Pertanyaan`;
DROP TABLE IF EXISTS `Sertifikat`;
DROP TABLE IF EXISTS `Ulasan`;
DROP TABLE IF EXISTS `Progres_Materi_Pengguna`;
DROP TABLE IF EXISTS `Kelas_Saya`;
DROP TABLE IF EXISTS `Pesanan`;
DROP TABLE IF EXISTS `Metode_Pembayaran`;
DROP TABLE IF EXISTS `Materi`;
DROP TABLE IF EXISTS `Modul`;
DROP TABLE IF EXISTS `Kelas`;
DROP TABLE IF EXISTS `Tutor`;
DROP TABLE IF EXISTS `Kategori`;
DROP TABLE IF EXISTS `User_profile`;
DROP TABLE IF EXISTS `User`;


-- -- - TABEL PENGGUNA & PROFIL-- -
    CREATE TABLE `User`(
        `user_id`
        INT PRIMARY KEY AUTO_INCREMENT,
        `email`
        VARCHAR(255) NOT NULL UNIQUE,
        `username`
        VARCHAR(255) NOT NULL UNIQUE,
        `password_hash`
        VARCHAR(255) NOT NULL,
        `role`
        VARCHAR(50) NOT NULL DEFAULT 'student',
        `verification_token` VARCHAR(255),
        `is_verified` BOOLEAN DEFAULT FALSE
    );

CREATE TABLE `User_profile`(
    `user_profile_id`
    INT PRIMARY KEY AUTO_INCREMENT,
    `user_id`
    INT NOT NULL UNIQUE,
    `full_name`
    VARCHAR(255),
    `gender`
    VARCHAR(20),
    `phone_number`
    VARCHAR(20),
    `profile_picture`
    VARCHAR(255)
);

-- -- - TABEL KONTEN KELAS-- -
CREATE TABLE `Kategori`(
    `category_id`
    INT PRIMARY KEY AUTO_INCREMENT,
    `category_name`
    VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE `Tutor`(
    `tutor_id`
    INT PRIMARY KEY AUTO_INCREMENT,
    `user_id`
    INT NOT NULL UNIQUE,
    `tutor_name`
    VARCHAR(100) NOT NULL,
    `tutor_title`
    VARCHAR(100),
    `tutor_avatar`
    VARCHAR(255)
);

CREATE TABLE `Kelas`(
    `class_id`
    INT PRIMARY KEY AUTO_INCREMENT,
    `title`
    VARCHAR(255) NOT NULL,
    `subtitle`
    TEXT,
    `price`
    DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    `image_url`
    VARCHAR(255),
    `category_id`
    INT,
    `tutor_id`
    INT,
    `rating`
    DECIMAL(3, 2),
    `rating_count`
    INT
);

-- -- - TABEL STRUKTUR MATERI KELAS-- -
CREATE TABLE `Modul`(
    `module_id`
    INT PRIMARY KEY AUTO_INCREMENT,
    `class_id`
    INT NOT NULL,
    `title`
    VARCHAR(255) NOT NULL,
    `sequence`
    INT NOT NULL DEFAULT 0
);

CREATE TABLE `Materi`(
    `material_id`
    INT PRIMARY KEY AUTO_INCREMENT,
    `module_id`
    INT NOT NULL,
    `title`
    VARCHAR(255) NOT NULL,
    `type`
    ENUM('video', 'quiz', 'summary', 'pretest') NOT NULL,
    `content_url`
    VARCHAR(255),
    `content_text`
    TEXT,
    `duration_in_minutes`
    INT DEFAULT 0,
    `sequence`
    INT NOT NULL DEFAULT 0,
    `quiz_title`
    VARCHAR(255),
    `quiz_description`
    TEXT
);

-- -- - TABEL TRANSAKSI & PEMBAYARAN-- -
    CREATE TABLE `Metode_Pembayaran`(
        `method_id`
        INT PRIMARY KEY AUTO_INCREMENT,
        `name`
        VARCHAR(100) NOT NULL UNIQUE,
        `category`
        VARCHAR(50) NOT NULL,
        `logo_url`
        VARCHAR(255),
        `is_active`
        BOOLEAN NOT NULL DEFAULT TRUE,
        `instructions`
        TEXT COMMENT 'Simpan instruksi dalam format JSON atau Markdown'
    );

CREATE TABLE `Pesanan`(
    `order_id`
    INT PRIMARY KEY AUTO_INCREMENT,
    `user_id`
    INT NOT NULL,
    `class_id`
    INT NOT NULL,
    `total_price`
    DECIMAL(10, 2) NOT NULL,
    `order_status`
    VARCHAR(50) NOT NULL DEFAULT 'pending',
    `order_date`
    DATETIME DEFAULT CURRENT_TIMESTAMP,
    `method_id`
    INT,
    `payment_code`
    VARCHAR(255),
    `payment_status`
    VARCHAR(50) DEFAULT 'pending',
    `payment_date`
    DATETIME
);

-- -- - TABEL HUBUNGAN PENGGUNA & KELAS-- -
    CREATE TABLE `Kelas_Saya`(
        `enrollment_id`
        INT PRIMARY KEY AUTO_INCREMENT,
        `user_id`
        INT NOT NULL,
        `class_id`
        INT NOT NULL,
        `enrollment_date`
        DATETIME DEFAULT CURRENT_TIMESTAMP,
        UNIQUE KEY `user_class_unique`(`user_id`, `class_id`)
    );

CREATE TABLE `Progres_Materi_Pengguna`(
    `progress_id`
    INT PRIMARY KEY AUTO_INCREMENT,
    `enrollment_id`
    INT NOT NULL,
    `material_id`
    INT NOT NULL,
    `completion_date`
    DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY `enrollment_material_unique`(`enrollment_id`, `material_id`)
);

CREATE TABLE `Ulasan`(
    `review_id`
    INT PRIMARY KEY AUTO_INCREMENT,
    `user_id`
    INT NOT NULL,
    `class_id`
    INT NOT NULL,
    `rating`
    INT NOT NULL COMMENT 'Star rating from 1 to 5',
    `comment`
    TEXT,
    `review_date`
    DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY `user_class_review_unique`(`user_id`, `class_id`)
);

CREATE TABLE `Sertifikat`(
    `certificate_id`
    INT PRIMARY KEY AUTO_INCREMENT,
    `user_id`
    INT NOT NULL,
    `class_id`
    INT NOT NULL,
    `issue_date`
    DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    `certificate_url`
    VARCHAR(255) NOT NULL,
    `unique_code`
    VARCHAR(50) NOT NULL UNIQUE,
    UNIQUE KEY `user_class_cert_unique`(`user_id`, `class_id`)
);

-- -- - TABEL SISTEM KUIS-- -
CREATE TABLE `Pertanyaan`(
    `question_id`
    INT PRIMARY KEY AUTO_INCREMENT,
    `material_id`
    INT NOT NULL COMMENT 'Langsung terhubung ke Materi bertipe kuis',
    `question_text`
    TEXT NOT NULL,
    `sequence`
    INT NOT NULL DEFAULT 0
);

CREATE TABLE `Pilihan_Jawaban`(
    `choice_id`
    INT PRIMARY KEY AUTO_INCREMENT,
    `question_id`
    INT NOT NULL,
    `choice_text`
    TEXT NOT NULL,
    `is_correct`
    BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE `Sesi_Kuis_Pengguna`(
    `session_id`
    INT PRIMARY KEY AUTO_INCREMENT,
    `enrollment_id`
    INT NOT NULL,
    `material_id`
    INT NOT NULL COMMENT 'Langsung terhubung ke Materi bertipe kuis',
    `start_time`
    DATETIME DEFAULT CURRENT_TIMESTAMP,
    `end_time`
    DATETIME,
    `final_score`
    INT,
    `user_answers_json`
    TEXT COMMENT 'Simpan jawaban pengguna dalam format JSON'
);

-- === === === === === === === === === === === === === === === === === === === === === ==
--HUBUNGAN (FOREIGN KEYS)
    -- === === === === === === === === === === === === === === === === === === === === === ==

    --Pengguna & Kelas
ALTER TABLE `User_profile`
ADD CONSTRAINT `fk_userprofile_user`
FOREIGN KEY(`user_id`) REFERENCES `User`(`user_id`) ON DELETE CASCADE;
ALTER TABLE `Tutor`
ADD CONSTRAINT `fk_tutor_user`
FOREIGN KEY(`user_id`) REFERENCES `User`(`user_id`) ON DELETE CASCADE;
ALTER TABLE `Kelas`
ADD CONSTRAINT `fk_kelas_kategori`
FOREIGN KEY(`category_id`) REFERENCES `Kategori`(`category_id`) ON DELETE SET NULL;
ALTER TABLE `Kelas`
ADD CONSTRAINT `fk_kelas_tutor`
FOREIGN KEY(`tutor_id`) REFERENCES `Tutor`(`tutor_id`) ON DELETE SET NULL;

--Konten Detail
ALTER TABLE `Modul`
ADD CONSTRAINT `fk_modul_kelas`
FOREIGN KEY(`class_id`) REFERENCES `Kelas`(`class_id`) ON DELETE CASCADE;
ALTER TABLE `Materi`
ADD CONSTRAINT `fk_materi_modul`
FOREIGN KEY(`module_id`) REFERENCES `Modul`(`module_id`) ON DELETE CASCADE;

--Pesanan & Pembayaran
ALTER TABLE `Pesanan`
ADD CONSTRAINT `fk_pesanan_user`
FOREIGN KEY(`user_id`) REFERENCES `User`(`user_id`);
ALTER TABLE `Pesanan`
ADD CONSTRAINT `fk_pesanan_kelas`
FOREIGN KEY(`class_id`) REFERENCES `Kelas`(`class_id`);
ALTER TABLE `Pesanan`
ADD CONSTRAINT `fk_pesanan_metodepembayaran`
FOREIGN KEY(`method_id`) REFERENCES `Metode_Pembayaran`(`method_id`) ON DELETE SET NULL;

--Interaksi Pengguna dengan Kelas
ALTER TABLE `Kelas_Saya`
ADD CONSTRAINT `fk_kelassaya_user`
FOREIGN KEY(`user_id`) REFERENCES `User`(`user_id`) ON DELETE CASCADE;
ALTER TABLE `Kelas_Saya`
ADD CONSTRAINT `fk_kelassaya_kelas`
FOREIGN KEY(`class_id`) REFERENCES `Kelas`(`class_id`) ON DELETE CASCADE;
ALTER TABLE `Progres_Materi_Pengguna`
ADD CONSTRAINT `fk_progres_enrollment`
FOREIGN KEY(`enrollment_id`) REFERENCES `Kelas_Saya`(`enrollment_id`) ON DELETE CASCADE;
ALTER TABLE `Progres_Materi_Pengguna`
ADD CONSTRAINT `fk_progres_materi`
FOREIGN KEY(`material_id`) REFERENCES `Materi`(`material_id`) ON DELETE CASCADE;
ALTER TABLE `Ulasan`
ADD CONSTRAINT `fk_ulasan_user`
FOREIGN KEY(`user_id`) REFERENCES `User`(`user_id`) ON DELETE CASCADE;
ALTER TABLE `Ulasan`
ADD CONSTRAINT `fk_ulasan_kelas`
FOREIGN KEY(`class_id`) REFERENCES `Kelas`(`class_id`) ON DELETE CASCADE;
ALTER TABLE `Sertifikat`
ADD CONSTRAINT `fk_sertifikat_user`
FOREIGN KEY(`user_id`) REFERENCES `User`(`user_id`) ON DELETE CASCADE;
ALTER TABLE `Sertifikat`
ADD CONSTRAINT `fk_sertifikat_kelas`
FOREIGN KEY(`class_id`) REFERENCES `Kelas`(`class_id`) ON DELETE CASCADE;

--Hubungan Kuis
ALTER TABLE `Pertanyaan`
ADD CONSTRAINT `fk_pertanyaan_materi`
FOREIGN KEY(`material_id`) REFERENCES `Materi`(`material_id`) ON DELETE CASCADE;
ALTER TABLE `Pilihan_Jawaban`
ADD CONSTRAINT `fk_pilihanjawaban_pertanyaan`
FOREIGN KEY(`question_id`) REFERENCES `Pertanyaan`(`question_id`) ON DELETE CASCADE;
ALTER TABLE `Sesi_Kuis_Pengguna`
ADD CONSTRAINT `fk_sesikuis_enrollment`
FOREIGN KEY(`enrollment_id`) REFERENCES `Kelas_Saya`(`enrollment_id`) ON DELETE CASCADE;
ALTER TABLE `Sesi_Kuis_Pengguna`
ADD CONSTRAINT `fk_sesikuis_materi`
FOREIGN KEY(`material_id`) REFERENCES `Materi`(`material_id`) ON DELETE CASCADE;

SET FOREIGN_KEY_CHECKS = 1;