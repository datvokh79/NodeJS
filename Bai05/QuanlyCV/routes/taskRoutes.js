
const express = require('express');
const router = express.Router();

const taskController = require('../controllers/taskController');
const validateTask = require('../middlewares/validateTask');

// Lấy danh sách và lọc công việc
router.get('/', taskController.getAllTasks);

// Xem chi tiết
router.get('/:id', taskController.getTaskById);

// Thêm công việc
router.post('/', validateTask, taskController.createTask);

// Cập nhật công việc
router.put('/:id', validateTask, taskController.updateTask);

// Xóa công việc
router.delete('/:id', taskController.deleteTask);

module.exports = router;
