const sachService = require('../services/sachService');

// Hiển thị danh sách sách
async function hienThiDanhSach(req, res, next) {
    try {
        const danhSachSach = await sachService.layDanhSachSach();

        res.render('sach/danhSach', {
            tieuDe: 'Kho sách BOOKVERSE',
            danhSachSach
        });
    } catch (loi) {
        next(loi);
    }
}

// Hiển thị chi tiết sách
async function hienThiChiTiet(req, res, next) {
    try {
        const sach = await sachService.laySachTheoMa(req.params.maSach);

        if (!sach) {
            return res.status(404).render('loi', {
                tieuDe: 'Không tìm thấy sách',
                thongBao: 'Quyển sách bạn đang tìm không tồn tại.'
            });
        }

        res.render('sach/chiTiet', {
            tieuDe: sach.tenSach,
            sach
        });
    } catch (loi) {
        next(loi);
    }
}

// Hiển thị biểu mẫu thêm sách
function hienThiFormThem(req, res) {
    res.render('sach/themSach', {
        tieuDe: 'Thêm sách mới'
    });
}

// Thêm sách mới
async function themSach(req, res, next) {
    try {
        await sachService.themSach(req.body);

        res.redirect('/sach');
    } catch (loi) {
        next(loi);
    }
}

// Xóa sách
async function xoaSach(req, res, next) {
    try {
        const ketQua = await sachService.xoaSach(req.params.maSach);

        if (!ketQua) {
            return res.status(404).send('Không tìm thấy sách cần xóa.');
        }

        res.redirect('/sach');
    } catch (loi) {
        next(loi);
    }
}

// Hiển thị biểu mẫu chỉnh sửa
async function hienThiFormSua(req, res, next) {
    try {
        const sach = await sachService.laySachTheoMa(req.params.maSach);

        if (!sach) {
            return res.status(404).render('loi', {
                tieuDe: 'Không tìm thấy sách',
                thongBao: 'Quyển sách cần chỉnh sửa không tồn tại.'
            });
        }

        res.render('sach/suaSach', {
            tieuDe: 'Chỉnh sửa sách',
            sach
        });
    } catch (loi) {
        next(loi);
    }
}

// Cập nhật sách
async function suaSach(req, res, next) {
    try {
        const sach = await sachService.capNhatSach(
            req.params.maSach,
            req.body
        );

        if (!sach) {
            return res.status(404).send('Không tìm thấy sách cần chỉnh sửa.');
        }

        res.redirect(`/sach/${sach.maSach}`);
    } catch (loi) {
        next(loi);
    }
}

// Tìm kiếm sách
async function timKiemSach(req, res, next) {
    try {
        const tuKhoa = String(req.query.tuKhoa || '').trim();

        const danhSachSach = await sachService.timKiemSach(tuKhoa);

        res.render('sach/danhSach', {
            tieuDe: 'Kết quả tìm kiếm',
            danhSachSach,
            tuKhoa
        });
    } catch (loi) {
        next(loi);
    }
}

module.exports = {
    hienThiDanhSach,
    hienThiChiTiet,
    hienThiFormThem,
    themSach,
    xoaSach,
    hienThiFormSua,
    suaSach,
    timKiemSach
};