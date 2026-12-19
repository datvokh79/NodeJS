const sachModel = require('../models/sachModel');

// Lấy danh sách sách và sắp xếp theo mã
async function layDanhSachSach() {
    const danhSach = await sachModel.layDanhSachSach();

    return danhSach.sort((a, b) =>
        a.maSach.localeCompare(b.maSach)
    );
}

// Tìm sách theo mã
async function laySachTheoMa(maSach) {
    return await sachModel.timSachTheoMa(maSach);
}

// Thêm sách mới
async function themSach(thongTin) {
    const sachMoi = {
        maSach: String(thongTin.maSach || '').trim().toUpperCase(),
        tenSach: String(thongTin.tenSach || '').trim(),
        tacGia: String(thongTin.tacGia || '').trim(),
        theLoai: String(thongTin.theLoai || '').trim(),
        namXuatBan: Number(thongTin.namXuatBan),
        soLuong: Number(thongTin.soLuong),
        anhBia: '/images/mac-dinh.jpg',
        moTa: String(thongTin.moTa || '').trim()
    };

    return await sachModel.themSach(sachMoi);
}

// Xóa sách
async function xoaSach(maSach) {
    return await sachModel.xoaSach(maSach);
}

// Cập nhật sách
async function capNhatSach(maSach, thongTin) {
    const thongTinMoi = {
        tenSach: String(thongTin.tenSach || '').trim(),
        tacGia: String(thongTin.tacGia || '').trim(),
        theLoai: String(thongTin.theLoai || '').trim(),
        namXuatBan: Number(thongTin.namXuatBan),
        soLuong: Number(thongTin.soLuong),
        moTa: String(thongTin.moTa || '').trim()
    };

    return await sachModel.capNhatSach(maSach, thongTinMoi);
}

// Tìm kiếm sách
async function timKiemSach(tuKhoa) {
    const danhSach = await sachModel.layDanhSachSach();

    const tuKhoaChuanHoa = String(tuKhoa || '').trim().toLowerCase();

    if (!tuKhoaChuanHoa) {
        return danhSach;
    }

    return danhSach.filter(sach =>
        String(sach.maSach || '').toLowerCase().includes(tuKhoaChuanHoa) ||
        String(sach.tenSach || '').toLowerCase().includes(tuKhoaChuanHoa) ||
        String(sach.tacGia || '').toLowerCase().includes(tuKhoaChuanHoa) ||
        String(sach.theLoai || '').toLowerCase().includes(tuKhoaChuanHoa)
    );
}

module.exports = {
    layDanhSachSach,
    laySachTheoMa,
    themSach,
    xoaSach,
    capNhatSach,
    timKiemSach
};