
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  Search,
  Plus,
  Trash2,
  Eye,
  Bug,
  Filter,
  RefreshCw
} from 'lucide-react';

import { getBugs, deleteBug } from '../services/bugService';

function Issues() {
  const [bugs, setBugs] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const fetchBugs = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await getBugs({
        search,
        status,
        priority
      });

      setBugs(response.data.data || []);
    } catch (err) {
      setError('Unable to load issues. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBugs();
  }, [search, status, priority]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this issue?'
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setError('');

      await deleteBug(id);

      setBugs((previous) =>
        previous.filter((bug) => bug._id !== id)
      );
    } catch (err) {
      setError('Unable to delete issue. Please try again.');
      console.error(err);
    } finally {
      setDeletingId(null);
    }
  };

  const clearFilters = () => {
    setSearch('');
    setStatus('');
    setPriority('');
  };

  const getPriorityStyle = (value) => {
    const styles = {
      Low: 'bg-green-100 text-green-700',
      Medium: 'bg-yellow-100 text-yellow-700',
      High: 'bg-orange-100 text-orange-700',
      Critical: 'bg-red-100 text-red-700'
    };

    return styles[value] || 'bg-slate-100 text-slate-700';
  };

  const getStatusStyle = (value) => {
    const styles = {
      Open: 'bg-blue-100 text-blue-700',
      'In Progress': 'bg-purple-100 text-purple-700',
      Resolved: 'bg-green-100 text-green-700'
    };

    return styles[value] || 'bg-slate-100 text-slate-700';
  };

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <section className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

        <div>
          <div className="flex items-center gap-2">
            <div className="bg-violet-100 text-violet-600 p-2 rounded-lg">
              <Bug size={22} />
            </div>

            <h1 className="text-2xl font-bold text-slate-800">
              All Issues
            </h1>
          </div>

          <p className="text-slate-500 mt-2 text-sm sm:text-base">
            Search, filter and manage your project issues.
          </p>
        </div>

        <Link
          to="/create"
          className="flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-5 py-3 rounded-lg font-medium transition w-full sm:w-auto"
        >
          <Plus size={18} />
          Create Issue
        </Link>

      </section>

      {/* Summary */}
      <section className="grid grid-cols-2 sm:grid-cols-3 gap-3">

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-sm text-slate-500">Matching Issues</p>
          <h3 className="text-2xl font-bold text-slate-800 mt-1">
            {bugs.length}
          </h3>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4">
          <p className="text-sm text-slate-500">Open</p>
          <h3 className="text-2xl font-bold text-blue-600 mt-1">
            {bugs.filter((bug) => bug.status === 'Open').length}
          </h3>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 col-span-2 sm:col-span-1">
          <p className="text-sm text-slate-500">Critical</p>
          <h3 className="text-2xl font-bold text-red-600 mt-1">
            {bugs.filter((bug) => bug.priority === 'Critical').length}
          </h3>
        </div>

      </section>

      {/* Search and Filters */}
      <section className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-sm">

        <div className="flex items-center gap-2 mb-4">
          <Filter size={19} className="text-violet-600" />

          <h2 className="font-semibold text-slate-800">
            Search and Filters
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">

          {/* Search */}
          <div className="relative">
            <Search
              size={19}
              className="absolute left-3 top-3.5 text-slate-400"
            />

            <input
              type="text"
              placeholder="Search issues..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500"
            />
          </div>

          {/* Status */}
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-violet-500"
          >
            <option value="">All Statuses</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          {/* Priority */}
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-violet-500"
          >
            <option value="">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>

        </div>

        {(search || status || priority) && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-2 text-sm text-violet-600 hover:text-violet-800 mt-4 font-medium"
          >
            <RefreshCw size={15} />
            Clear all filters
          </button>
        )}

      </section>

      {/* Issues Table */}
      <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">

        <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">

          <div>
            <h2 className="font-semibold text-slate-800">
              Issue List
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              {bugs.length} matching issues found
            </p>
          </div>

          <span className="text-xs text-slate-400">
            Manage your reported issues
          </span>

        </div>

        {error && (
          <p className="p-4 text-red-600 bg-red-50 border-b border-red-100">
            {error}
          </p>
        )}

        {loading ? (
          <div className="p-10 text-center text-slate-500">
            Loading issues...
          </div>
        ) : bugs.length === 0 ? (

          <div className="p-10 text-center">

            <div className="bg-slate-100 text-slate-500 p-4 rounded-full w-fit mx-auto mb-4">
              <Bug size={28} />
            </div>

            <h3 className="font-semibold text-slate-800">
              No matching issues found
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Try changing your search or filter options.
            </p>

            <button
              onClick={clearFilters}
              className="text-violet-600 hover:text-violet-800 font-medium text-sm mt-4"
            >
              Clear filters
            </button>

          </div>

        ) : (

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[750px]">

              <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                <tr>
                  <th className="p-4">Issue</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Priority</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Assignee</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>

              <tbody>
                {bugs.map((bug) => (
                  <tr
                    key={bug._id}
                    className="border-t border-slate-100 hover:bg-slate-50 transition"
                  >

                    <td className="p-4 max-w-[240px]">
                      <p className="font-medium text-slate-800 truncate">
                        {bug.title}
                      </p>

                      <p className="text-xs text-slate-400 mt-1">
                        #{bug._id.slice(-6).toUpperCase()}
                      </p>
                    </td>

                    <td className="p-4 text-sm text-slate-600">
                      {bug.category || 'General'}
                    </td>

                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getPriorityStyle(bug.priority)}`}>
                        {bug.priority}
                      </span>
                    </td>

                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusStyle(bug.status)}`}>
                        {bug.status}
                      </span>
                    </td>

                    <td className="p-4 text-sm text-slate-600">
                      {bug.assignee || 'Unassigned'}
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-3">

                        <Link
                          to={`/issues/${bug._id}`}
                          title="View issue"
                          aria-label={`View ${bug.title}`}
                          className="text-violet-600 hover:text-violet-800 p-1"
                        >
                          <Eye size={19} />
                        </Link>

                        <button
                          onClick={() => handleDelete(bug._id)}
                          disabled={deletingId === bug._id}
                          title="Delete issue"
                          aria-label={`Delete ${bug.title}`}
                          className="text-red-500 hover:text-red-700 disabled:opacity-40 p-1"
                        >
                          {deletingId === bug._id ? (
                            <span className="text-xs">...</span>
                          ) : (
                            <Trash2 size={19} />
                          )}
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}

      </section>

    </div>
  );
}

export default Issues;
