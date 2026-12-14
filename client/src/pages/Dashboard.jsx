
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  Bug,
  CircleDot,
  Clock,
  CheckCircle,
  AlertTriangle,
  PlusCircle,
  ArrowRight,
  Activity,
  TrendingUp
} from 'lucide-react';

import StatCard from '../components/StatCard';
import { getBugs, getBugStats } from '../services/bugService';

function Dashboard() {
  const [bugs, setBugs] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    open: 0,
    inProgress: 0,
    resolved: 0,
    critical: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [bugsResponse, statsResponse] = await Promise.all([
          getBugs(),
          getBugStats()
        ]);

        setBugs(bugsResponse.data.data || []);
        setStats(statsResponse.data.data || {
          total: 0,
          open: 0,
          inProgress: 0,
          resolved: 0,
          critical: 0
        });
      } catch (err) {
        setError('Unable to load dashboard data.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const getPriorityStyle = (priority) => {
    const styles = {
      Low: 'bg-green-100 text-green-700',
      Medium: 'bg-yellow-100 text-yellow-700',
      High: 'bg-orange-100 text-orange-700',
      Critical: 'bg-red-100 text-red-700'
    };

    return styles[priority] || 'bg-slate-100 text-slate-700';
  };

  const getStatusStyle = (status) => {
    const styles = {
      Open: 'bg-blue-100 text-blue-700',
      'In Progress': 'bg-purple-100 text-purple-700',
      Resolved: 'bg-green-100 text-green-700'
    };

    return styles[status] || 'bg-slate-100 text-slate-700';
  };

  // Calculate progress percentages
  const getPercentage = (value) => {
    if (!stats.total) return 0;
    return Math.round((value / stats.total) * 100);
  };

  // Priority counts from actual issue data
  const priorityCounts = {
    Low: bugs.filter((bug) => bug.priority === 'Low').length,
    Medium: bugs.filter((bug) => bug.priority === 'Medium').length,
    High: bugs.filter((bug) => bug.priority === 'High').length,
    Critical: bugs.filter((bug) => bug.priority === 'Critical').length
  };

  const priorityItems = [
    {
      name: 'Critical',
      count: priorityCounts.Critical,
      color: 'bg-red-500',
      textColor: 'text-red-600'
    },
    {
      name: 'High',
      count: priorityCounts.High,
      color: 'bg-orange-500',
      textColor: 'text-orange-600'
    },
    {
      name: 'Medium',
      count: priorityCounts.Medium,
      color: 'bg-yellow-500',
      textColor: 'text-yellow-600'
    },
    {
      name: 'Low',
      count: priorityCounts.Low,
      color: 'bg-green-500',
      textColor: 'text-green-600'
    }
  ];

  const statCards = [
    {
      title: 'Total Issues',
      value: stats.total,
      icon: Bug,
      color: 'bg-violet-100 text-violet-600'
    },
    {
      title: 'Open Issues',
      value: stats.open,
      icon: CircleDot,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'In Progress',
      value: stats.inProgress,
      icon: Clock,
      color: 'bg-purple-100 text-purple-600'
    },
    {
      title: 'Resolved',
      value: stats.resolved,
      icon: CheckCircle,
      color: 'bg-green-100 text-green-600'
    },
    {
      title: 'Critical Issues',
      value: stats.critical,
      icon: AlertTriangle,
      color: 'bg-red-100 text-red-600'
    }
  ];

  // Sort issues by most recently updated
  const recentBugs = [...bugs]
    .sort((a, b) => {
      return new Date(b.updatedAt || b.createdAt) -
        new Date(a.updatedAt || a.createdAt);
    })
    .slice(0, 5);

  return (
    <div className="space-y-6 sm:space-y-8">

      {/* Welcome Section */}
      <section className="bg-gradient-to-r from-violet-700 to-indigo-600 rounded-2xl p-5 sm:p-8 text-white shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">

          <div>
            <p className="text-violet-200 text-sm font-medium mb-2">
              PROJECT OVERVIEW
            </p>

            <h1 className="text-2xl sm:text-3xl font-bold">
              Welcome to BugBoard!
            </h1>

            <p className="text-violet-100 mt-2 text-sm sm:text-base">
              Keep track of your bugs, manage tasks and monitor project progress.
            </p>
          </div>

          <Link
            to="/create"
            className="inline-flex items-center justify-center gap-2 bg-white text-violet-700 hover:bg-violet-50 px-5 py-3 rounded-lg font-semibold transition w-full sm:w-auto"
          >
            <PlusCircle size={19} />
            Create Issue
          </Link>

        </div>

        <div className="mt-6 pt-5 border-t border-white/20 flex items-center gap-2 text-sm text-violet-100">
          <Activity size={17} />
          <span>
            {stats.total} total issues currently tracked in your workspace
          </span>
        </div>
      </section>

      {/* Error Message */}
      {error && (
        <p className="text-red-600 bg-red-50 border border-red-200 p-4 rounded-lg">
          {error}
        </p>
      )}

      {loading ? (
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-slate-500">
          Loading dashboard...
        </div>
      ) : (
        <>
          {/* Statistics */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">
                Issue Statistics
              </h2>

              <span className="text-xs sm:text-sm text-slate-400">
                Live overview
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
              {statCards.map((card) => (
                <StatCard
                  key={card.title}
                  title={card.title}
                  value={card.value}
                  icon={card.icon}
                  color={card.color}
                />
              ))}
            </div>
          </section>

          {/* Progress and Priority Overview */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">

            {/* Issue Progress */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-sm">

              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-semibold text-slate-800">
                    Issue Progress
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Current status of your issues
                  </p>
                </div>

                <div className="bg-violet-100 text-violet-600 p-2 rounded-lg">
                  <TrendingUp size={21} />
                </div>
              </div>

              <div className="space-y-5">

                {/* Open */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-slate-700">
                      Open
                    </span>
                    <span className="text-slate-500">
                      {stats.open} ({getPercentage(stats.open)}%)
                    </span>
                  </div>

                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full transition-all"
                      style={{ width: `${getPercentage(stats.open)}%` }}
                    />
                  </div>
                </div>

                {/* In Progress */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-slate-700">
                      In Progress
                    </span>
                    <span className="text-slate-500">
                      {stats.inProgress} ({getPercentage(stats.inProgress)}%)
                    </span>
                  </div>

                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-purple-500 rounded-full transition-all"
                      style={{ width: `${getPercentage(stats.inProgress)}%` }}
                    />
                  </div>
                </div>

                {/* Resolved */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium text-slate-700">
                      Resolved
                    </span>
                    <span className="text-slate-500">
                      {stats.resolved} ({getPercentage(stats.resolved)}%)
                    </span>
                  </div>

                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-green-500 rounded-full transition-all"
                      style={{ width: `${getPercentage(stats.resolved)}%` }}
                    />
                  </div>
                </div>

              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center">
                <span className="text-sm text-slate-500">
                  Overall resolution rate
                </span>

                <span className="text-lg font-bold text-green-600">
                  {getPercentage(stats.resolved)}%
                </span>
              </div>
            </div>

            {/* Priority Overview */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-sm">

              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-semibold text-slate-800">
                    Priority Overview
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">
                    Issues grouped by priority
                  </p>
                </div>

                <div className="bg-orange-100 text-orange-600 p-2 rounded-lg">
                  <AlertTriangle size={21} />
                </div>
              </div>

              <div className="space-y-5">
                {priorityItems.map((item) => {
                  const percentage = bugs.length
                    ? Math.round((item.count / bugs.length) * 100)
                    : 0;

                  return (
                    <div key={item.name}>
                      <div className="flex justify-between items-center text-sm mb-2">
                        <span className={`font-medium ${item.textColor}`}>
                          {item.name}
                        </span>

                        <span className="text-slate-500">
                          {item.count} issues
                        </span>
                      </div>

                      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${item.color} rounded-full transition-all`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <p className="text-sm text-slate-500">
                  Pay special attention to critical and high-priority issues.
                </p>
              </div>
            </div>

          </section>

          {/* Recent Issues */}
          <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">

            <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">

              <div>
                <h2 className="text-lg font-semibold text-slate-800">
                  Recent Issues
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Your latest updated issues
                </p>
              </div>

              <Link
                to="/issues"
                className="inline-flex items-center gap-2 text-violet-600 text-sm font-medium hover:text-violet-800"
              >
                View All Issues
                <ArrowRight size={16} />
              </Link>

            </div>

            {recentBugs.length === 0 ? (
              <div className="p-10 text-center">
                <div className="bg-violet-100 text-violet-600 p-4 rounded-full w-fit mx-auto mb-4">
                  <Bug size={28} />
                </div>

                <h3 className="font-semibold text-slate-800">
                  No issues yet
                </h3>

                <p className="text-sm text-slate-500 mt-2">
                  Create your first issue to start tracking your project.
                </p>

                <Link
                  to="/create"
                  className="inline-flex items-center gap-2 mt-5 bg-violet-600 hover:bg-violet-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium"
                >
                  <PlusCircle size={17} />
                  Create First Issue
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left min-w-[650px]">

                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                    <tr>
                      <th className="p-4">Issue</th>
                      <th className="p-4">Category</th>
                      <th className="p-4">Priority</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Assignee</th>
                    </tr>
                  </thead>

                  <tbody>
                    {recentBugs.map((bug) => (
                      <tr
                        key={bug._id}
                        className="border-t border-slate-100 hover:bg-slate-50 transition"
                      >
                        <td className="p-4">
                          <Link
                            to={`/issues/${bug._id}`}
                            className="font-medium text-slate-800 hover:text-violet-600"
                          >
                            {bug.title}
                          </Link>

                          <p className="text-xs text-slate-400 mt-1">
                            #{bug._id.slice(-6).toUpperCase()}
                          </p>
                        </td>

                        <td className="p-4 text-sm text-slate-600">
                          {bug.category || 'General'}
                        </td>

                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityStyle(bug.priority)}`}>
                            {bug.priority}
                          </span>
                        </td>

                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(bug.status)}`}>
                            {bug.status}
                          </span>
                        </td>

                        <td className="p-4 text-sm text-slate-600">
                          {bug.assignee || 'Unassigned'}
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>
            )}

          </section>

          {/* Bottom Quick Action */}
          <section className="bg-violet-50 border border-violet-100 rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">

            <div>
              <h2 className="font-semibold text-slate-800">
                Have you found a new bug?
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Report it now and keep your project organized.
              </p>
            </div>

            <Link
              to="/create"
              className="inline-flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-5 py-3 rounded-lg text-sm font-medium transition"
            >
              <PlusCircle size={18} />
              Report an Issue
            </Link>

          </section>

        </>
      )}
    </div>
  );
}

export default Dashboard;
