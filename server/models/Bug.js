
import mongoose from 'mongoose';

const bugSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Bug title is required'],
            trim: true
        },

        description: {
            type: String,
            required: [true, 'Description is required']
        },

        priority: {
            type: String,
            enum: ['Low', 'Medium', 'High', 'Critical'],
            default: 'Medium'
        },

        status: {
            type: String,
            enum: ['Open', 'In Progress', 'Resolved'],
            default: 'Open'
        },

        category: {
            type: String,
            default: 'General'
        },

        assignee: {
            type: String,
            default: 'Unassigned'
        }
    },
    {
        timestamps: true
    }
);

const Bug = mongoose.model('Bug', bugSchema);

export default Bug;
