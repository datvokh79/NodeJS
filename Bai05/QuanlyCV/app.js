
require('dotenv').config();

const express = require('express');
const connectDatabase = require('./config/database');
const taskRoutes = require('./routes/taskRoutes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware đọc JSON
app.use(express.json());

// Kiểm tra máy chủ
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'FRAME API is running',
        version: '1.0.0'
    });
});

// Nhóm API quản lý công việc
app.use('/api/tasks', taskRoutes);

// Xử lý đường dẫn không tồn tại
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Không tìm thấy API yêu cầu'
    });
});

// Middleware xử lý lỗi
app.use(errorHandler);

// Khởi động máy chủ
const startServer = async () => {
    try {
        await connectDatabase();

        app.listen(PORT, '0.0.0.0', () => {
            console.log('================================');
            console.log('       FRAME - DAILY MOMENTS');
            console.log('================================');
            console.log(`Server: http://localhost:${PORT}`);
            console.log(`API: http://localhost:${PORT}/api/tasks`);
            console.log('================================');
        });
    } catch (error) {
        console.error('FRAME startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
