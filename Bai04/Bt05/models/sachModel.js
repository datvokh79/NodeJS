const fs = require('fs').promises;
const path = require('path');

// Đường dẫn đến dữ liệu sách
const duongDanDuLieu = path.join(__dirname, '../data/sach.json');

// Đọc toàn bộ dữ liệu sách
async function layDanhSachSach() {
    const duLieu = await fs.readFile(duongDanDuLieu, 'utf8');
    return JSON.parse(duLieu);
}

// Tìm sách theo mã
async function timSachTheoMa(maSach) {
    const danhSach = await layDanhSachSach();

    return danhSach.find(sach => sach.maSach === maSach);
}

// Thêm sách mới
async function themSach(sachMoi) {
    const danhSach = await layDanhSachSach();

    danhSach.push(sachMoi);

    await fs.writeFile(
        duongDanDuLieu,
        JSON.stringify(danhSach, null, 2),
        'utf8'
    );

    return sachMoi;
}

// Cập nhật thông tin sách
async function capNhatSach(maSach, thongTinMoi) {
    const danhSach = await layDanhSachSach();

    const viTri = danhSach.findIndex(
        sach => sach.maSach === maSach
    );

    if (viTri === -1) {
        return null;
    }

    danhSach[viTri] = {
        ...danhSach[viTri],
        ...thongTinMoi,
        maSach
    };

    await fs.writeFile(
        duongDanDuLieu,
        JSON.stringify(danhSach, null, 2),
        'utf8'
    );

    return danhSach[viTri];
}

// Xóa sách
async function xoaSach(maSach) {
    const danhSach = await layDanhSachSach();

    const danhSachMoi = danhSach.filter(
        sach => sach.maSach !== maSach
    );

    if (danhSach.length === danhSachMoi.length) {
        return false;
    }

    await fs.writeFile(
        duongDanDuLieu,
        JSON.stringify(danhSachMoi, null, 2),
        'utf8'
    );

    return true;
}

// Xuất các chức năng để Controller sử dụng
module.exports = {
    layDanhSachSach,
    timSachTheoMa,
    themSach,
    capNhatSach,
    xoaSach
};