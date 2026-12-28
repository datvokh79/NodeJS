
const Task = require('../models/taskModel');
const generateFrameCode = require('../utils/generateFrameCode');

// Lấy danh sách và lọc công việc
const getAllTasks = async (filters = {}) => {
    return await Task.find(filters).sort({ createdAt: -1 });
};

// Tìm công việc theo ID
const getTaskById = async (id) => {
    return await Task.findById(id);
};

// Tạo công việc mới
const createTask = async (taskData) => {
    const newTask = new Task({
        frameCode: generateFrameCode(),
        ...taskData
    });

    return await newTask.save();
};

// Cập nhật công việc
const updateTask = async (id, taskData) => {
    return await Task.findByIdAndUpdate(
        id,
        taskData,
        {
            new: true,
            runValidators: true
        }
    );
};

// Xóa công việc
const deleteTask = async (id) => {
    return await Task.findByIdAndDelete(id);
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};
