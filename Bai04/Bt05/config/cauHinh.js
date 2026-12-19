const path = require('path');

const cauHinh = {

    // Thông tin ứng dụng
    tenUngDung: 'BOOKVERSE - THƯ VIỆN KHÔNG GIAN SỐ',

    // Cổng chạy ứng dụng
    congChay: process.env.PORT || 3000,

    // Đường dẫn lưu dữ liệu sách
    duongDanDuLieu: path.join(__dirname, '../data/sach.json'),

    // Số sách hiển thị trên kệ 3D
    soSachTrungBay: 7,

    // Giới hạn nội dung
    gioiHanMoTa: 500

};

module.exports = cauHinh;