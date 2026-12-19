const express = require('express');
const router = express.Router();

// Kết nối Controller
const sachController = require('../controllers/sachController');

// Kết nối Middleware
const kiemTraSach = require('../middlewares/kiemTraSach');


// =====================================
// CÁC ROUTE DANH SÁCH VÀ TÌM KIẾM
// =====================================

// Trang danh sách sách
router.get('/', sachController.hienThiDanhSach);

// Tìm kiếm sách
router.get('/tim-kiem', sachController.timKiemSach);


// =====================================
// CÁC ROUTE THÊM SÁCH
// =====================================

// Hiển thị biểu mẫu thêm sách
router.get('/them', sachController.hienThiFormThem);

// Xử lý thêm sách
router.post('/them', kiemTraSach, sachController.themSach);


// =====================================
// CÁC ROUTE CHỈNH SỬA SÁCH
// =====================================

// Hiển thị biểu mẫu chỉnh sửa
router.get('/:maSach/sua', sachController.hienThiFormSua);

// Xử lý cập nhật sách
router.post('/:maSach/sua', kiemTraSach, sachController.suaSach);


// =====================================
// CÁC ROUTE XÓA SÁCH
// =====================================

// Xử lý xóa sách
router.post('/:maSach/xoa', sachController.xoaSach);


// =====================================
// ROUTE CHI TIẾT SÁCH
// =====================================

// Đặt cuối cùng để tránh ảnh hưởng các đường dẫn cụ thể
router.get('/:maSach', sachController.hienThiChiTiet);


module.exports = router;