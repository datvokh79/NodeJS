function ghiNhatKy(req, res, next) {
    const thoiGianBatDau = Date.now();

    res.on('finish', () => {
        const thoiGianXuLy = Date.now() - thoiGianBatDau;

        console.log(
            `[${new Date().toLocaleString('vi-VN')}]`,
            `${req.method} ${req.originalUrl}`,
            `- Trạng thái: ${res.statusCode}`,
            `- Thời gian: ${thoiGianXuLy}ms`
        );
    });

    next();
}

module.exports = ghiNhatKy;