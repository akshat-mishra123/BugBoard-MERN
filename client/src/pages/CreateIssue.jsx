
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  PlusCircle,
  AlertCircle,
  CheckCircle,
  Loader2,
} from 'lucide-react';
import { createBug } from '../services/bugService';

function CreateIssue() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    status: 'Open',
    category: 'General',
    assignee: 'Unassigned',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');

    if (!formData.title.trim() || !formData.description.trim()) {
      setError('Title and description are required.');
      return;
    }

    try {
      setLoading(true);

      await createBug({
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
      });

      setSuccess('Issue created successfully!');

      setTimeout(() => {
        navigate('/');
      }, 1200);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to create issue. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100';

  const labelClass =
    'mb-2 block text-sm font-semibold text-gray-700';

  return (
    <div className="min-h-full bg-gray-50 px-4 py-5 sm:px-6 sm:py-8 lg:px-8">

      <div className="mx-auto max-w-4xl">

        {/* Page heading */}
        <div className="mb-6 sm:mb-8">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="mb-4 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Back to Dashboard
          </button>

          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
              <PlusCircle size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                Create New Issue
              </h1>

              <p className="mt-1 text-sm text-gray-500 sm:text-base">
                Report a bug or create a new task for your project.
              </p>
            </div>
          </div>
        </div>

        {/* Form card */}
        <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-7">

          {/* Success message */}
          {success && (
            <div
              role="status"
              className="mb-6 flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700"
            >
              <CheckCircle size={20} />
              {success}
            </div>
          )}

          {/* Error message */}
          {error && (
            <div
              role="alert"
              className="mb-6 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <AlertCircle size={20} />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Title */}
            <div>
              <label className={labelClass}>
                Issue Title <span className="text-red-500">*</span>
              </label>

              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                maxLength={120}
                className={inputClass}
                placeholder="e.g. Login button is not working"
                required
              />

              <p className="mt-1 text-right text-xs text-gray-400">
                {formData.title.length}/120
              </p>
            </div>

            {/* Description */}
            <div>
              <label className={labelClass}>
                Description <span className="text-red-500">*</span>
              </label>

              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                maxLength={2000}
                rows={5}
                className={`${inputClass} resize-y`}
                placeholder="Explain the issue, steps to reproduce it, and expected behavior..."
                required
              />

              <p className="mt-1 text-right text-xs text-gray-400">
                {formData.description.length}/2000
              </p>
            </div>

            {/* Priority and Status */}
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

            </div>

            {/* Category and Assignee */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              <div>
                <label className={labelClass}>Category</label>

                <input
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  maxLength={50}
                  className={inputClass}
                  placeholder="e.g. UI, Backend, API"
                />
              </div>

              <div>
                <label className={labelClass}>Assignee</label>

                <input
                  name="assignee"
                  value={formData.assignee}
                  onChange={handleChange}
                  maxLength={100}
                  className={inputClass}
                  placeholder="Enter team member name"
                />
              </div>

            </div>

            {/* Actions */}
            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">

              <button
                type="button"
                onClick={() => navigate('/issues')}
                disabled={loading}
                className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <PlusCircle size={18} />
                    Create Issue
                  </>
                )}
              </button>

            </div>

          </form>
        </div>

        <p className="mt-4 text-center text-xs text-gray-400">
          Fields marked with * are required.
        </p>

      </div>
    </div>
  );
}

export default CreateIssue;
