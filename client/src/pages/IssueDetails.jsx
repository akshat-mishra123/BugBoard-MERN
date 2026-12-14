
import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Pencil,
  Trash2,
  Save,
  X,
  MessageSquare,
  Loader2,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';

import {
  getBugById,
  updateBug,
  deleteBug,
  getComments,
  addComment,
} from '../services/bugService';

function IssueDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [bug, setBug] = useState(null);
  const [comments, setComments] = useState([]);

  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [commentSaving, setCommentSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    status: 'Open',
    category: 'General',
    assignee: '',
  });

  const [commentData, setCommentData] = useState({
    author: '',
    message: '',
  });

  const inputClass =
    'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100';

  const labelClass =
    'mb-2 block text-sm font-semibold text-gray-700';

  // Fetch issue details and comments
  const fetchIssue = async () => {
    try {
      setLoading(true);
      setError('');

      const [bugResponse, commentResponse] = await Promise.all([
        getBugById(id),
        getComments(id),
      ]);

      const issue = bugResponse.data.data;

      setBug(issue);
      setComments(commentResponse.data.data);

      setFormData({
        title: issue.title,
        description: issue.description,
        priority: issue.priority,
        status: issue.status,
        category: issue.category,
        assignee: issue.assignee,
      });
    } catch (err) {
      console.error(err);
      setError('Unable to load issue details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssue();
  }, [id]);

  // Handle edit form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Cancel editing and restore saved values
  const handleCancelEdit = () => {
    setFormData({
      title: bug.title,
      description: bug.description,
      priority: bug.priority,
      status: bug.status,
      category: bug.category,
      assignee: bug.assignee,
    });

    setEditing(false);
    setError('');
    setSuccess('');
  };

  // Update issue
  const handleUpdate = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');

    if (!formData.title.trim() || !formData.description.trim()) {
      setError('Title and description are required.');
      return;
    }

    try {
      setSaving(true);

      const response = await updateBug(id, {
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
        assignee: formData.assignee.trim() || 'Unassigned',
      });

      setBug(response.data.data);
      setEditing(false);
      setSuccess('Issue updated successfully!');
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message || 'Unable to update issue.'
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete issue
  const handleDelete = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this issue?'
    );

    if (!confirmed) return;

    setError('');
    setSuccess('');

    try {
      setDeleting(true);
      await deleteBug(id);
      navigate('/issues');
    } catch (err) {
      console.error(err);
      setError('Unable to delete issue.');
    } finally {
      setDeleting(false);
    }
  };

  // Add comment
  const handleComment = async (e) => {
    e.preventDefault();

    setError('');
    setSuccess('');

    if (
      !commentData.author.trim() ||
      !commentData.message.trim()
    ) {
      setError('Please enter your name and comment.');
      return;
    }

    try {
      setCommentSaving(true);

      const response = await addComment(id, {
        author: commentData.author.trim(),
        message: commentData.message.trim(),
      });

      setComments((previous) => [
        response.data.data,
        ...previous,
      ]);

      setCommentData({
        author: '',
        message: '',
      });

      setSuccess('Comment added successfully!');
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message || 'Unable to add comment.'
      );
    } finally {
      setCommentSaving(false);
    }
  };

  // Loading screen
  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center gap-3 text-gray-500">
        <Loader2 size={22} className="animate-spin" />
        <p>Loading issue details...</p>
      </div>
    );
  }

  // Error screen
  if (error && !bug) {
    return (
      <div className="mx-auto max-w-4xl space-y-4 px-4 py-8 sm:px-6">
        <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
          <AlertCircle size={20} />
          <p>{error}</p>
        </div>

        <Link
          to="/issues"
          className="inline-flex items-center gap-2 font-medium text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft size={17} />
          Back to Issues
        </Link>
      </div>
    );
  }

  if (!bug) return null;

  return (
    <div className="min-h-full bg-gray-50 px-4 py-5 sm:px-6 sm:py-8">

      <div className="mx-auto max-w-4xl space-y-5 sm:space-y-6">

        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <Link
            to="/issues"
            className="flex w-fit items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-blue-600"
          >
            <ArrowLeft size={18} />
            Back to Issues
          </Link>

          <div className="flex flex-wrap gap-2">

            <button
              type="button"
              onClick={() => {
                if (editing) {
                  handleCancelEdit();
                } else {
                  setEditing(true);
                  setError('');
                  setSuccess('');
                }
              }}
              disabled={saving || deleting}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50 sm:flex-none"
            >
              {editing ? <X size={17} /> : <Pencil size={17} />}
              {editing ? 'Cancel Edit' : 'Edit Issue'}
            </button>

            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting || saving}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50 sm:flex-none"
            >
              {deleting ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <Trash2 size={17} />
              )}
              {deleting ? 'Deleting...' : 'Delete'}
            </button>

          </div>
        </div>

        {/* Success and Error Messages */}
        {error && (
          <div
            role="alert"
            className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            <AlertCircle size={19} />
            {error}
          </div>
        )}

        {success && (
          <div
            role="status"
            className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
          >
            <CheckCircle size={19} />
            {success}
          </div>
        )}

        {/* Issue Information */}
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-7">

          {editing ? (

            /* Edit Form */
            <form onSubmit={handleUpdate} className="space-y-6">

              <div>
                <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
                  Edit Issue
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                  Update the issue information below.
                </p>
              </div>

              <div>
                <label className={labelClass}>
                  Title <span className="text-red-500">*</span>
                </label>

                <input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  maxLength={120}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>
                  Description <span className="text-red-500">*</span>
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  maxLength={2000}
                  rows={5}
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <label className={labelClass}>Priority</label>

                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {['Low', 'Medium', 'High', 'Critical'].map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Status</label>

                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {['Open', 'In Progress', 'Resolved'].map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Category</label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {['UI', 'Backend', 'Database', 'API', 'Authentication', 'General'].map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Assignee</label>

                  <input
                    name="assignee"
                    value={formData.assignee}
                    onChange={handleChange}
                    maxLength={100}
                    className={inputClass}
                    placeholder="Enter assignee name"
                  />
                </div>

              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={handleCancelEdit}
                  disabled={saving}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save size={18} />
                      Save Changes
                    </>
                  )}
                </button>

              </div>

            </form>

          ) : (

            /* Issue View */
            <>
              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                  Issue #{bug._id.slice(-6).toUpperCase()}
                </p>

                <h1 className="mt-2 break-words text-2xl font-bold text-gray-900 sm:text-3xl">
                  {bug.title}
                </h1>
              </div>

              <div className="mb-6">
                <h2 className="mb-2 text-sm font-semibold text-gray-700">
                  Description
                </h2>

                <p className="whitespace-pre-wrap break-words text-sm leading-7 text-gray-600 sm:text-base">
                  {bug.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-gray-100 pt-6 sm:grid-cols-4">

                <div className="min-w-0">
                  <p className="text-xs font-medium text-gray-400 sm:text-sm">
                    Status
                  </p>
                  <p className="mt-2 break-words text-sm font-semibold text-gray-800">
                    {bug.status}
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-gray-400 sm:text-sm">
                    Priority
                  </p>
                  <p className="mt-2 break-words text-sm font-semibold text-gray-800">
                    {bug.priority}
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-gray-400 sm:text-sm">
                    Category
                  </p>
                  <p className="mt-2 break-words text-sm font-semibold text-gray-800">
                    {bug.category}
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-gray-400 sm:text-sm">
                    Assignee
                  </p>
                  <p className="mt-2 break-words text-sm font-semibold text-gray-800">
                    {bug.assignee}
                  </p>
                </div>

              </div>

              <div className="mt-6 border-t border-gray-100 pt-5">
                <p className="text-xs text-gray-400">
                  Created: {new Date(bug.createdAt).toLocaleString()}
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  Last updated: {new Date(bug.updatedAt).toLocaleString()}
                </p>
              </div>
            </>
          )}

        </div>

        {/* Comments Section */}
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-7">

          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
              <MessageSquare size={21} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Discussion
              </h2>
              <p className="text-sm text-gray-500">
                {comments.length} {comments.length === 1 ? 'comment' : 'comments'}
              </p>
            </div>
          </div>

          {/* Add Comment Form */}
          <form onSubmit={handleComment} className="space-y-4">

            <div>
              <label className={labelClass}>Your Name</label>

              <input
                type="text"
                placeholder="Enter your name"
                value={commentData.author}
                onChange={(e) =>
                  setCommentData((previous) => ({
                    ...previous,
                    author: e.target.value,
                  }))
                }
                maxLength={80}
                required
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Comment</label>

              <textarea
                placeholder="Write a comment..."
                value={commentData.message}
                onChange={(e) =>
                  setCommentData((previous) => ({
                    ...previous,
                    message: e.target.value,
                  }))
                }
                maxLength={1000}
                rows={3}
                required
                className={`${inputClass} resize-y`}
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={commentSaving}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {commentSaving ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    Adding...
                  </>
                ) : (
                  <>
                    <MessageSquare size={17} />
                    Add Comment
                  </>
                )}
              </button>
            </div>

          </form>

          {/* Comment History */}
          <div className="mt-7 space-y-4 border-t border-gray-100 pt-6">

            <h3 className="text-sm font-semibold text-gray-800">
              Previous Comments
            </h3>

            {comments.length === 0 ? (

              <div className="rounded-xl bg-gray-50 px-4 py-8 text-center">
                <MessageSquare
                  size={25}
                  className="mx-auto mb-2 text-gray-300"
                />
                <p className="text-sm text-gray-500">
                  No comments yet. Start the discussion!
                </p>
              </div>

            ) : (

              comments.map((comment) => (

                <div
                  key={comment._id}
                  className="rounded-xl border border-gray-100 p-4"
                >

                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">

                    <p className="break-words text-sm font-semibold text-gray-800">
                      {comment.author}
                    </p>

                    <p className="text-xs text-gray-400">
                      {new Date(comment.createdAt).toLocaleString()}
                    </p>

                  </div>

                  <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-gray-600">
                    {comment.message}
                  </p>

                </div>

              ))

            )}

          </div>

        </div>

      </div>
    </div>
  );
}

export default IssueDetails;
