
const errorHandler = (error, req, res, next) => {
    console.error('FRAME ERROR:', error);

    if (error.name === 'ValidationError') {
        return res.status(400).json({
            success: false,
            message: 'Dữ liệu không hợp lệ',
            errors: Object.values(error.errors).map(
                item => item.message
            )
        });
    }

    if (error.code === 11000) {
        return res.status(400).json({
            success: false,
            message: 'Mã Frame đã tồn tại'
        });
    }

    if (error.name === 'CastError') {
        return res.status(400).json({
            success: false,
            message: 'Dữ liệu không đúng định dạng'
        });
    }

    res.status(500).json({
        success: false,
        message: 'Lỗi máy chủ FRAME',
        error: process.env.NODE_ENV === 'development'
            ? error.message
            : undefined
    });
};

module.exports = errorHandler;
