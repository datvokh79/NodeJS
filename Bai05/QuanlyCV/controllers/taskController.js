
const mongoose = require('mongoose');
const taskService = require('../services/taskService');

// GET: Lấy danh sách công việc
const getAllTasks = async (req, res, next) => {
    try {
        const { status, priority } = req.query;

        const filters = {};

        if (status) {
            filters.status = status;
        }

        if (priority) {
            filters.priority = priority;
        }

        if (
            status &&
            !['pending', 'in_progress', 'completed'].includes(status)
        ) {
            return res.status(400).json({
                success: false,
                message: 'Trạng thái lọc không hợp lệ'
            });
        }

        if (
            priority &&
            !['low', 'medium', 'high'].includes(priority)
        ) {
            return res.status(400).json({
                success: false,
                message: 'Mức ưu tiên lọc không hợp lệ'
            });
        }

        const tasks = await taskService.getAllTasks(filters);

        res.status(200).json({
            success: true,
            total: tasks.length,
            data: tasks
        });
    } catch (error) {
        next(error);
    }
};

// GET: Xem chi tiết công việc
const getTaskById = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'ID công việc không hợp lệ'
            });
        }

        const task = await taskService.getTaskById(id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy công việc'
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// POST: Thêm công việc
const createTask = async (req, res, next) => {
    try {
        const task = await taskService.createTask(req.body);

        res.status(201).json({
            success: true,
            message: 'Đã lưu Frame thành công',
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// PUT: Cập nhật công việc
const updateTask = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'ID công việc không hợp lệ'
            });
        }

        const task = await taskService.updateTask(id, req.body);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy công việc cần cập nhật'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Đã cập nhật Frame thành công',
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// DELETE: Xóa công việc
const deleteTask = async (req, res, next) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'ID công việc không hợp lệ'
            });
        }

        const task = await taskService.deleteTask(id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy công việc cần xóa'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Đã xóa Frame thành công',
            data: task
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
