const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ==========================================
// 1. CẤU HÌNH GIAO DIỆN EJS
// ==========================================

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ==========================================
// 2. CẤU HÌNH TÀI NGUYÊN TĨNH
// ==========================================

app.use(express.static(path.join(__dirname, 'public')));

// ==========================================
// 3. ĐỌC DỮ LIỆU TỪ BIỂU MẪU
// ==========================================

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// ==========================================
// 4. KẾT NỐI MIDDLEWARE
// ==========================================

const ghiNhatKy = require('./middlewares/ghiNhatKy');
const xuLyLoi = require('./middlewares/xuLyLoi');

app.use(ghiNhatKy);

// ==========================================
// 5. KẾT NỐI ROUTES
// ==========================================

const sachRoutes = require('./routes/sachRoutes');

app.use('/sach', sachRoutes);

// ==========================================
// 6. TRANG CHỦ
// ==========================================

app.get('/', (req, res) => {
    res.redirect('/sach');
});

// ==========================================
// 7. XỬ LÝ TRANG KHÔNG TỒN TẠI (404)
// ==========================================

app.use((req, res, next) => {
    res.status(404).render('loi', {
        tieuDe: 'Không tìm thấy trang',
        thongBao: 'Đường dẫn bạn truy cập không tồn tại hoặc đã bị thay đổi.'
    });
});

// ==========================================
// 8. XỬ LÝ LỖI HỆ THỐNG (500)
// ==========================================

app.use(xuLyLoi);

// ==========================================
// 9. KHỞI CHẠY MÁY CHỦ
// ==========================================

app.listen(PORT, () => {
    console.log('======================================');
    console.log('       BOOKVERSE - THƯ VIỆN SỐ');
    console.log('======================================');
    console.log(`Máy chủ đang chạy tại: http://localhost:${PORT}`);
    console.log('Trạng thái: Đang hoạt động');
    console.log('======================================');
});