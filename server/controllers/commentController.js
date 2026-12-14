
import Comment from '../models/Comment.js';
import Bug from '../models/Bug.js';


export const addComment = async (req, res) => {
    try {
        const { author, message } = req.body;
        const { id } = req.params;

        if (!author?.trim() || !message?.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Author and message are required'
            });
        }

        const bug = await Bug.findById(id);

        if (!bug) {
            return res.status(404).json({
                success: false,
                message: 'Bug not found'
            });
        }

        const comment = await Comment.create({
            bugId: id,
            author,
            message
        });

        res.status(201).json({
            success: true,
            message: 'Comment added successfully',
            data: comment
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};



export const getComments = async (req, res) => {
    try {
        const { id } = req.params;

        const bug = await Bug.findById(id);

        if (!bug) {
            return res.status(404).json({
                success: false,
                message: 'Bug not found'
            });
        }

        const comments = await Comment.find({
            bugId: id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: comments.length,
            data: comments
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: 'Invalid bug ID'
        });
    }
};
