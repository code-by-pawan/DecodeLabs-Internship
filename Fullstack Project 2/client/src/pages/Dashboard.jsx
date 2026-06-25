import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../components/Toast.jsx';
import api from '../utils/api.js';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  TrendingUp, 
  Calendar,
  Plus,
  ArrowRight,
  Activity,
  User,
  ListTodo
} from 'lucide-react';
import GlassCard from '../components/GlassCard.jsx';
import RippleButton from '../components/RippleButton.jsx';
import { SkeletonDashboard } from '../components/SkeletonLoader.jsx';

const Dashboard = () => {
  const { user } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [recentTasks, setRecentTasks] = useState([]);
  const [activities, setActivities] = useState([]);

  const fetchData = async () => {
    try {
      setLoading(true);
      // Run parallel API requests
      const [statsRes, tasksRes, logsRes] = await Promise.all([
        api.get('/api/tasks/stats'),
        api.get('/api/tasks?limit=3&status=pending'),
        api.get('/api/users/activity')
      ]);

      setStats(statsRes.data.stats);
      setRecentTasks(tasksRes.data.tasks);
      setActivities(logsRes.data.logs.slice(0, 5)); // Take latest 5
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      addToast('Failed to load dashboard statistics', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCompleteTask = async (taskId, taskTitle) => {
    try {
      await api.put(`/api/tasks/${taskId}`, { status: 'completed' });
      addToast(`Completed: "${taskTitle}"`, 'success');
      // Refresh dashboard data
      fetchData();
    } catch (err) {
      addToast('Failed to complete task', 'error');
    }
  };

  // Greeting helper based on time
  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return 'Good Morning';
    if (hours < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  if (loading) {
    return <SkeletonDashboard />;
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Greeting Section */}
      <GlassCard 
        hover={false} 
        className="relative overflow-hidden bg-gradient-to-r from-indigo-600/10 via-purple-600/5 to-transparent border-indigo-500/10 p-8"
      >
        <div className="relative z-10 max-w-2xl">
          <span className="text-xs uppercase font-extrabold tracking-widest text-indigo-400">
            Overview Dashboard
          </span>
          <h1 className="text-3xl font-extrabold text-[var(--text-primary)] mt-1.5 tracking-tight">
            {getGreeting()}, {user?.name}!
          </h1>
          <p className="text-[var(--text-secondary)] text-sm mt-3 leading-relaxed">
            {stats?.completionRate === 100 && stats?.totalTasks > 0
              ? "Incredible! You have completed all your tasks. Enjoy your free time! 🎉"
              : stats?.totalTasks > 0
              ? `You have completed ${stats.completionRate}% of your tasks. There are ${stats.pendingTasks + stats.inProgressTasks} tasks waiting for your attention.`
              : "Welcome to TaskFlow! Get started by adding your very first task using the floating plus button at the bottom."}
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <RippleButton
              onClick={() => navigate('/tasks')}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/20 text-sm"
            >
              <span>Manage Tasks</span>
              <ArrowRight className="w-4 h-4" />
            </RippleButton>
            <RippleButton
              onClick={() => navigate('/profile')}
              className="px-5 py-2.5 bg-white/5 hover:bg-white/10 text-[var(--text-primary)] font-bold rounded-xl border border-zinc-200/5 text-sm"
            >
              <span>View Profile</span>
            </RippleButton>
          </div>
        </div>
        {/* Abstract floating circles */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-600/10 rounded-full blur-3xl -z-10 pointer-events-none" />
      </GlassCard>

      {/* Statistics Cards Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Tasks */}
        <GlassCard hover className="p-5 flex items-center justify-between border-zinc-200/5">
          <div>
            <span className="text-xs font-semibold text-[var(--text-secondary)] block">Total Tasks</span>
            <span className="text-3xl font-extrabold mt-1.5 block tracking-tight">{stats?.totalTasks}</span>
            <span className="text-[10px] text-zinc-500 font-semibold block mt-1">Aggregated task count</span>
          </div>
          <div className="p-3 bg-indigo-500/10 text-indigo-500 rounded-xl">
            <ListTodo className="w-6 h-6" />
          </div>
        </GlassCard>

        {/* Completed */}
        <GlassCard hover className="p-5 flex items-center justify-between border-zinc-200/5">
          <div>
            <span className="text-xs font-semibold text-[var(--text-secondary)] block">Completed Tasks</span>
            <span className="text-3xl font-extrabold text-emerald-500 mt-1.5 block tracking-tight">{stats?.completedTasks}</span>
            <span className="text-[10px] text-emerald-500/70 font-semibold block mt-1">{stats?.completionRate}% efficiency rate</span>
          </div>
          <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </GlassCard>

        {/* Pending / In-Progress */}
        <GlassCard hover className="p-5 flex items-center justify-between border-zinc-200/5">
          <div>
            <span className="text-xs font-semibold text-[var(--text-secondary)] block">Pending Tasks</span>
            <span className="text-3xl font-extrabold text-amber-500 mt-1.5 block tracking-tight">
              {stats?.pendingTasks + stats?.inProgressTasks}
            </span>
            <span className="text-[10px] text-amber-500/70 font-semibold block mt-1">{stats?.inProgressTasks} active in progress</span>
          </div>
          <div className="p-3 bg-amber-500/10 text-amber-500 rounded-xl">
            <Clock className="w-6 h-6" />
          </div>
        </GlassCard>

        {/* Overdue */}
        <GlassCard hover className="p-5 flex items-center justify-between border-zinc-200/5">
          <div>
            <span className="text-xs font-semibold text-[var(--text-secondary)] block">Overdue Tasks</span>
            <span className="text-3xl font-extrabold text-rose-500 mt-1.5 block tracking-tight">{stats?.overdueTasks}</span>
            <span className="text-[10px] text-rose-500/70 font-semibold block mt-1">Requires immediate attention</span>
          </div>
          <div className="p-3 bg-rose-500/10 text-rose-500 rounded-xl">
            <AlertCircle className="w-6 h-6" />
          </div>
        </GlassCard>
      </section>

      {/* Analytics, Recent Tasks & Timeline Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Recent Tasks & Analytics */}
        <div className="lg:col-span-2 space-y-6">
          {/* Progress Analytics Card */}
          <GlassCard hover={false} className="border-zinc-200/5">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-extrabold text-md flex items-center gap-2">
                <TrendingUp className="w-4.5 h-4.5 text-indigo-500" />
                <span>Task Completion Analytics</span>
              </h3>
              <span className="text-xs font-bold text-indigo-500 bg-indigo-500/10 px-2.5 py-1 rounded-full">
                {stats?.completionRate}% Finished
              </span>
            </div>

            {/* Visual Bar */}
            <div className="space-y-4">
              <div className="w-full h-4 bg-zinc-800 rounded-full overflow-hidden border border-white/5">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-1000 ease-out" 
                  style={{ width: `${stats?.completionRate || 0}%` }}
                />
              </div>

              {/* Aggregated Details */}
              <div className="grid grid-cols-3 gap-4 pt-2 text-center">
                <div className="p-3 bg-white/5 rounded-xl border border-zinc-200/5">
                  <span className="text-[10px] text-[var(--text-secondary)] font-semibold block uppercase">Low Priority</span>
                  <span className="text-lg font-bold mt-1 block">{stats?.priorityStats?.low || 0}</span>
                </div>
                <div className="p-3 bg-white/5 rounded-xl border border-zinc-200/5">
                  <span className="text-[10px] text-[var(--text-secondary)] font-semibold block uppercase">Medium Priority</span>
                  <span className="text-lg font-bold mt-1 block">{stats?.priorityStats?.medium || 0}</span>
                </div>
                <div className="p-3 bg-white/5 rounded-xl border border-zinc-200/5">
                  <span className="text-[10px] text-[var(--text-secondary)] font-semibold block uppercase">High Priority</span>
                  <span className="text-lg font-bold text-rose-500 mt-1 block">{stats?.priorityStats?.high || 0}</span>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Recent Tasks List */}
          <GlassCard hover={false} className="border-zinc-200/5">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-extrabold text-md flex items-center gap-2">
                <CheckCircle2 className="w-4.5 h-4.5 text-indigo-500" />
                <span>Pending Action Items</span>
              </h3>
              <Link 
                to="/tasks" 
                className="text-xs font-bold text-indigo-500 hover:text-indigo-400 inline-flex items-center gap-1 group"
              >
                <span>View all</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>

            {recentTasks.length === 0 ? (
              <div className="text-center py-8 text-[var(--text-secondary)] text-sm">
                No pending tasks found. Good job! 👍
              </div>
            ) : (
              <div className="divide-y divide-zinc-200/5">
                {recentTasks.map((task) => (
                  <div key={task._id} className="py-4 flex items-center justify-between first:pt-0 last:pb-0">
                    <div className="flex items-center gap-3.5 overflow-hidden">
                      <button
                        onClick={() => handleCompleteTask(task._id, task.title)}
                        className="w-5.5 h-5.5 rounded-lg border-2 border-zinc-700 hover:border-emerald-500 hover:bg-emerald-500/10 flex items-center justify-center text-transparent hover:text-emerald-500 transition-all cursor-pointer"
                        title="Mark Complete"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                      <div className="overflow-hidden">
                        <h4 className="text-sm font-semibold truncate text-[var(--text-primary)]">
                          {task.title}
                        </h4>
                        <p className="text-xs text-[var(--text-secondary)] truncate mt-0.5">
                          {task.description || 'No description provided'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 flex-shrink-0">
                      <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase ${
                        task.priority === 'high' ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20' :
                        task.priority === 'medium' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                        'bg-sky-500/10 text-sky-500 border border-sky-500/20'
                      }`}>
                        {task.priority}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>
        </div>

        {/* Right Side: Profile Summary & Activity Log Timeline */}
        <div className="space-y-6">
          {/* Profile Card Summary */}
          <GlassCard hover={false} className="border-zinc-200/5">
            <div className="flex items-center gap-4">
              <img
                src={user?.avatar || 'https://api.dicebear.com/7.x/initials/svg?seed=U'}
                alt={user?.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500/20 shadow-md"
              />
              <div className="overflow-hidden">
                <h4 className="font-extrabold text-sm truncate text-[var(--text-primary)]">
                  {user?.name}
                </h4>
                <p className="text-xs text-[var(--text-secondary)] truncate">
                  {user?.email}
                </p>
                <span className="inline-block text-[10px] font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-md mt-1 capitalize">
                  {user?.theme} Theme Active
                </span>
              </div>
            </div>
          </GlassCard>

          {/* Activity Timeline Card */}
          <GlassCard hover={false} className="border-zinc-200/5 flex flex-col flex-grow">
            <h3 className="font-extrabold text-md flex items-center gap-2 mb-6">
              <Activity className="w-4.5 h-4.5 text-indigo-500" />
              <span>Activity Timeline</span>
            </h3>

            {activities.length === 0 ? (
              <div className="text-center py-8 text-[var(--text-secondary)] text-sm">
                No recent activity logs available.
              </div>
            ) : (
              <div className="relative pl-4 border-l border-zinc-800 space-y-5 flex-grow">
                {activities.map((log) => {
                  let indicatorBg = 'bg-indigo-500';
                  if (log.action === 'LOGIN') indicatorBg = 'bg-emerald-500';
                  if (log.action === 'COMPLETE_TASK') indicatorBg = 'bg-purple-500';
                  if (log.action === 'DELETE_TASK') indicatorBg = 'bg-rose-500';

                  return (
                    <div key={log._id} className="relative">
                      {/* Circle Dot */}
                      <span className={`absolute -left-[20.5px] top-1 w-2.5 h-2.5 rounded-full ring-4 ring-[var(--bg-primary)] ${indicatorBg}`} />
                      
                      <div>
                        <span className="text-xs font-semibold block text-[var(--text-primary)]">
                          {log.details}
                        </span>
                        <span className="text-[10px] text-[var(--text-secondary)] block mt-0.5">
                          {new Date(log.createdAt).toLocaleTimeString('en-US', {
                            hour: 'numeric',
                            minute: '2-digit',
                            hour12: true
                          })} • {new Date(log.createdAt).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
export { Dashboard };
