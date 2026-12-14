
import mongoose from 'mongoose';
import Bug from '../models/Bug.js';
import Comment from '../models/Comment.js';

const priorities = ['Low', 'Medium', 'High', 'Critical'];
const statuses = ['Open', 'In Progress', 'Resolved'];

const allowedFields = [
  'title',
  'description',
  'priority',
  'status',
  'category',
  'assignee'
];


const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const validateBugData = (data, isUpdate = false) => {
  const errors = [];

  if (!isUpdate || data.title !== undefined) {
    if (typeof data.title !== 'string' || !data.title.trim()) {
      errors.push('Title is required.');
    } else if (data.title.trim().length > 120) {
      errors.push('Title cannot exceed 120 characters.');
    }
  }

  if (!isUpdate || data.description !== undefined) {
    if (
      typeof data.description !== 'string' ||
      !data.description.trim()
    ) {
      errors.push('Description is required.');
    } else if (data.description.trim().length > 2000) {
      errors.push('Description cannot exceed 2000 characters.');
    }
  }

  if (
    data.priority !== undefined &&
    !priorities.includes(data.priority)
  ) {
    errors.push('Invalid priority value.');
  }

  if (
    data.status !== undefined &&
    !statuses.includes(data.status)
  ) {
    errors.push('Invalid status value.');
  }

  return errors;
};


export const createBug = async (req, res) => {
  try {
    const errors = validateBugData(req.body);

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: errors.join(' ')
      });
    }

    const bugData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        bugData[field] =
          typeof req.body[field] === 'string'
            ? req.body[field].trim()
            : req.body[field];
      }
    });

    const bug = await Bug.create(bugData);

    res.status(201).json({
      success: true,
      message: 'Issue created successfully.',
      data: bug
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to create issue.'
    });
  }
};


export const getBugs = async (req, res) => {
  try {
    const { status, priority, search } = req.query;
    const filter = {};

    if (status) {
      if (!statuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid status filter.'
        });
      }

      filter.status = status;
    }

    if (priority) {
      if (!priorities.includes(priority)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid priority filter.'
        });
      }

      filter.priority = priority;
    }

    if (search) {
      if (typeof search !== 'string' || search.length > 100) {
        return res.status(400).json({
          success: false,
          message: 'Search must be a string of at most 100 characters.'
        });
      }

      filter.title = {
        $regex: escapeRegex(search),
        $options: 'i'
      };
    }

    const bugs = await Bug.find(filter).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bugs.length,
      data: bugs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve issues.'
    });
  }
};


export const getBugById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid issue ID.'
      });
    }

    const bug = await Bug.findById(req.params.id);

    if (!bug) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found.'
      });
    }

    res.status(200).json({
      success: true,
      data: bug
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve issue.'
    });
  }
};


export const updateBug = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid issue ID.'
      });
    }

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields provided for update.'
      });
    }

    const errors = validateBugData(updateData, true);

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: errors.join(' ')
      });
    }

    for (const field of ['title', 'description', 'category', 'assignee']) {
      if (typeof updateData[field] === 'string') {
        updateData[field] = updateData[field].trim();
      }
    }

    const bug = await Bug.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true
      }
    );

    if (!bug) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found.'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Issue updated successfully.',
      data: bug
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to update issue.'
    });
  }
};


export const deleteBug = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid issue ID.'
      });
    }

    const bug = await Bug.findByIdAndDelete(req.params.id);

    if (!bug) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found.'
      });
    }

    await Comment.deleteMany({ bugId: req.params.id });

    res.status(200).json({
      success: true,
      message: 'Issue and associated comments deleted successfully.'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to delete issue.'
    });
  }
};


export const getBugStats = async (req, res) => {
  try {
    const [total, open, inProgress, resolved, critical] =
      await Promise.all([
        Bug.countDocuments(),
        Bug.countDocuments({ status: 'Open' }),
        Bug.countDocuments({ status: 'In Progress' }),
        Bug.countDocuments({ status: 'Resolved' }),
        Bug.countDocuments({ priority: 'Critical' })
      ]);

    res.status(200).json({
      success: true,
      data: {
        total,
        open,
        inProgress,
        resolved,
        critical
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve dashboard statistics.'
    });
  }
};
