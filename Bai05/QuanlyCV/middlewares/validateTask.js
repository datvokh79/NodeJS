
const validateTask = (req, res, next) => {
    const { title, dueDate, priority, status } = req.body;

    if (typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({
            success: false,
            message: 'Tiêu đề công việc không hợp lệ'
        });
    }

    if (title.trim().length > 150) {
        return res.status(400).json({
            success: false,
            message: 'Tiêu đề không được vượt quá 150 ký tự'
        });
    }

    if (!dueDate || isNaN(Date.parse(dueDate))) {
        return res.status(400).json({
            success: false,
            message: 'Thời hạn không hợp lệ'
        });
    }

    if (
        priority !== undefined &&
        !['low', 'medium', 'high'].includes(priority)
    ) {
        return res.status(400).json({
            success: false,
            message: 'Mức độ ưu tiên chỉ nhận low, medium hoặc high'
        });
    }

    if (
        status !== undefined &&
        !['pending', 'in_progress', 'completed'].includes(status)
    ) {
        return res.status(400).json({
            success: false,
            message: 'Trạng thái không hợp lệ'
        });
    }

    next();
};

module.exports = validateTask;
