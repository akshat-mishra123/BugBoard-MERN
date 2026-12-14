
import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema(
    {
        bugId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Bug',
            required: true
        },

        author: {
            type: String,
            required: true,
            trim: true
        },

        message: {
            type: String,
            required: true,
            trim: true
        }
    },
    {
        timestamps: true
    }
);

const Comment = mongoose.model('Comment', commentSchema);

export default Comment;
