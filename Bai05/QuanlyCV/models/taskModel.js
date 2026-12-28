
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
    {
        frameCode: {
            type: String,
            required: true,
            unique: true
        },

        title: {
            type: String,
            required: [true, 'Tiêu đề công việc không được để trống'],
            trim: true,
            maxlength: 150
        },

        description: {
            type: String,
            default: '',
            trim: true
        },

        dueDate: {
            type: Date,
            required: [true, 'Vui lòng nhập thời hạn']
        },

        priority: {
            type: String,
            enum: ['low', 'medium', 'high'],
            default: 'medium'
        },

        status: {
            type: String,
            enum: ['pending', 'in_progress', 'completed'],
            default: 'pending'
        }
    },
    {
        timestamps: true,
        versionKey: false
    }
);

module.exports = mongoose.model('Task', taskSchema);
