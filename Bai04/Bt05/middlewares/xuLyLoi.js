function xuLyLoi(loi, req, res, next) {
    console.error('Lỗi hệ thống:', loi);

    // Kiểm tra phản hồi đã được gửi hay chưa
    if (res.headersSent) {
        return next(loi);
    }

    res.status(500).render('loi', {
        tieuDe: 'Đã xảy ra lỗi',
        thongBao: 'Hệ thống đang gặp sự cố. Vui lòng thử lại sau.'
    });
}

module.exports = xuLyLoi;