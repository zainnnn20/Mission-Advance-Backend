const handleUpload = (req, res) => {
    if (!req.file) {
        return res.status(400).json({
            message: 'Mohon pilih file untuk diunggah'
        });
    }

    res.status(200).json({
        message: 'File berhasil diunggah',
        file: {
            filename: req.file.filename,
            path: req.file.path,
            size: req.file.size
        }
    });
};

module.exports = {
    handleUpload
};