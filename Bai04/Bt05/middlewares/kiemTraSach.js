const sachModel = require('../models/sachModel');

// Kiểm tra dữ liệu sách trước khi lưu
async function kiemTraSach(req, res, next) {

    try {

        // Lấy và chuẩn hóa dữ liệu đầu vào
        const maSach = String(req.body.maSach || '')
            .trim()
            .toUpperCase();

        const tenSach = String(req.body.tenSach || '').trim();

        const tacGia = String(req.body.tacGia || '').trim();

        const theLoai = String(req.body.theLoai || '').trim();

        const moTa = String(req.body.moTa || '').trim();

        const namXuatBan = req.body.namXuatBan;

        const soLuong = req.body.soLuong;


        // Xác định thao tác thêm mới
        const laThemMoi =
            req.method === 'POST' &&
            req.baseUrl + req.path === '/sach/them';


        // =====================================
        // KIỂM TRA THÔNG TIN BẮT BUỘC
        // =====================================

        if (!tenSach || !tacGia || !theLoai) {

            return res.status(400).send(
                'Vui lòng nhập đầy đủ thông tin sách.'
            );

        }


        // =====================================
        // KIỂM TRA MÃ SÁCH
        // =====================================

        if (laThemMoi) {

            if (!maSach) {

                return res.status(400).send(
                    'Mã sách không được để trống.'
                );

            }

            const sachTonTai = await sachModel.timSachTheoMa(maSach);

            if (sachTonTai) {

                return res.status(400).send(
                    'Mã sách đã tồn tại.'
                );

            }

        }


        // =====================================
        // KIỂM TRA NĂM XUẤT BẢN
        // =====================================

        const nam = Number(namXuatBan);

        const namHienTai = new Date().getFullYear();

        if (
            namXuatBan === undefined ||
            String(namXuatBan).trim() === '' ||
            !Number.isInteger(nam) ||
            nam < 1 ||
            nam > namHienTai
        ) {

            return res.status(400).send(
                'Năm xuất bản không hợp lệ.'
            );

        }


        // =====================================
        // KIỂM TRA SỐ LƯỢNG
        // =====================================

        const soLuongSach = Number(soLuong);

        if (
            soLuong === undefined ||
            String(soLuong).trim() === '' ||
            !Number.isInteger(soLuongSach) ||
            soLuongSach < 0
        ) {

            return res.status(400).send(
                'Số lượng sách phải là số nguyên không âm.'
            );

        }


        // =====================================
        // KIỂM TRA ĐỘ DÀI NỘI DUNG
        // =====================================

        if (tenSach.length > 150) {

            return res.status(400).send(
                'Tên sách không được vượt quá 150 ký tự.'
            );

        }

        if (tacGia.length > 100) {

            return res.status(400).send(
                'Tên tác giả không được vượt quá 100 ký tự.'
            );

        }

        if (moTa.length > 500) {

            return res.status(400).send(
                'Mô tả sách không được vượt quá 500 ký tự.'
            );

        }


        // =====================================
        // CẬP NHẬT DỮ LIỆU ĐÃ KIỂM TRA
        // =====================================

        req.body.maSach = maSach;

        req.body.tenSach = tenSach;

        req.body.tacGia = tacGia;

        req.body.theLoai = theLoai;

        req.body.namXuatBan = nam;

        req.body.soLuong = soLuongSach;

        req.body.moTa = moTa;


        // Chuyển sang middleware hoặc Controller tiếp theo
        next();

    } catch (loi) {

        next(loi);

    }

}

module.exports = kiemTraSach;