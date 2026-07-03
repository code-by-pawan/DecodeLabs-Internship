import React, { useState, useEffect, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'react-hot-toast';
import {
  FiSearch,
  FiPlus,
  FiTrash2,
  FiEdit,
  FiChevronLeft,
  FiChevronRight,
  FiActivity,
  FiLayers,
  FiAlertTriangle,
  FiCheckCircle,
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import StatsCard from '../components/StatsCard';
import GlassCard from '../components/GlassCard';
import Badge from '../components/Badge';
import Button from '../components/Button';
import Input from '../components/Input';
import Modal from '../components/Modal';
import SkeletonLoader from '../components/SkeletonLoader';

const Dashboard = () => {
  const { user } = useAuth();
  
  // Tasks list and stats states
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, todo: 0, inProgress: 0, completed: 0 });
  const [loading, setLoading] = useState(true);
  
  // Filter, search, and page states
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [sort, setSort] = useState('-createdAt');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // react-hook-form setup
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  // Fetch tasks helper
  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = {
        page,
        limit: 6,
        sort,
      };

      if (search) params.search = search;
      if (statusFilter) params.status = statusFilter;
      if (priorityFilter) params.priority = priorityFilter;
      if (categoryFilter) params.category = categoryFilter;

      const res = await API.get('/items', { params });
      
      if (res.data && res.data.success) {
        setTasks(res.data.items);
        setTotalPages(res.data.pagination.totalPages);
        setTotalItems(res.data.pagination.totalItems);
        setStats(res.data.stats);
      }
    } catch (err) {
      console.error('Error fetching tasks:', err);
      toast.error('Failed to retrieve tasks from server');
    } finally {
      setLoading(false);
    }
  }, [page, search, statusFilter, priorityFilter, categoryFilter, sort]);

  useEffect(() => {
    // Fetch tasks whenever dependency states change
    fetchTasks();
  }, [fetchTasks]);

  // Open modal for task creation
  const handleOpenCreateModal = () => {
    setEditingTask(null);
    reset({
      title: '',
      description: '',
      category: 'feature',
      status: 'todo',
      priority: 'medium',
    });
    setIsModalOpen(true);
  };

  // Open modal for task editing
  const handleOpenEditModal = (task) => {
    setEditingTask(task);
    setValue('title', task.title);
    setValue('description', task.description || '');
    setValue('category', task.category);
    setValue('status', task.status);
    setValue('priority', task.priority);
    setIsModalOpen(true);
  };

  // Create or Update task submission handler
  const onFormSubmit = async (data) => {
    try {
      if (editingTask) {
        // Edit Task
        const res = await API.put(`/items/${editingTask._id}`, data);
        if (res.data && res.data.success) {
          toast.success('Task updated successfully!');
          setIsModalOpen(false);
          fetchTasks();
        }
      } else {
        // Create Task
        const res = await API.post('/items', data);
        if (res.data && res.data.success) {
          toast.success('Task created successfully!');
          setIsModalOpen(false);
          fetchTasks();
        }
      }
    } catch (err) {
      console.error('Error saving task:', err);
      toast.error(err.response?.data?.error || 'Failed to save task');
    }
  };

  // Delete task handler
  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task? This action is irreversible.')) {
      try {
        const res = await API.delete(`/items/${taskId}`);
        if (res.data && res.data.success) {
          toast.success('Task deleted successfully');
          fetchTasks();
        }
      } catch (err) {
        console.error('Error deleting task:', err);
        toast.error(err.response?.data?.error || 'Failed to delete task');
      }
    }
  };

  // Get avatar gradient mapping (matches layout)
  const getAvatarGradient = (avatarId) => {
    const gradients = {
      'avatar-1': 'from-pink-500 to-rose-500',
      'avatar-2': 'from-purple-500 to-indigo-500',
      'avatar-3': 'from-blue-500 to-sky-500',
      'avatar-4': 'from-teal-500 to-emerald-500',
      'avatar-5': 'from-amber-500 to-orange-500',
      'avatar-6': 'from-fuchsia-500 to-purple-500',
      'avatar-7': 'from-violet-500 to-purple-500',
      'avatar-8': 'from-cyan-500 to-blue-500',
    };
    return gradients[avatarId] || 'from-primary-500 to-indigo-500';
  };

  // Stats calculation
  const completedPercentage = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;
  const inProgressPercentage = stats.total > 0 ? Math.round((stats.inProgress / stats.total) * 100) : 0;
  const todoPercentage = stats.total > 0 ? Math.round((stats.todo / stats.total) * 100) : 0;

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* 1. TOP STATISTICS BAR */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Scope"
          value={stats.total}
          icon={FiLayers}
          description="Total items tracked under authorization scope"
          color="primary"
        />
        <StatsCard
          title="Completed"
          value={stats.completed}
          percentage={completedPercentage}
          icon={FiCheckCircle}
          description="Tasks archived and finished"
          color="emerald"
        />
        <StatsCard
          title="In Progress"
          value={stats.inProgress}
          percentage={inProgressPercentage}
          icon={FiActivity}
          description="Tasks currently being designed or coded"
          color="blue"
        />
        <StatsCard
          title="Backlog"
          value={stats.todo}
          percentage={todoPercentage}
          icon={FiAlertTriangle}
          description="Tasks in planning backlog"
          color="amber"
        />
      </div>

      {/* 2. FILTER & CONTROLS TOOLBAR */}
      <GlassCard className="p-4 md:p-5" hoverable={false}>
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-stretch lg:items-center">
          
          {/* Search bar */}
          <div className="relative flex-1 min-w-[200px]">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search tasks by title or content..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1); // Reset page on filter edit
              }}
              className="w-full pl-10 pr-4 py-2 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 rounded-xl text-sm outline-none text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:border-primary-500 dark:focus:border-primary-500 focus:ring-2 focus:ring-primary-500/25 transition-all"
            />
          </div>

          {/* Filters Select Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 lg:w-auto">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setPage(1);
              }}
              className="py-2 px-3 bg-white/40 dark:bg-slate-900/40 border border-slate-200/85 dark:border-slate-800/85 rounded-xl text-xs outline-none text-slate-650 dark:text-slate-350 focus:border-primary-500 transition-all cursor-pointer"
            >
              <option value="">All Statuses</option>
              <option value="todo">Todo</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>

            <select
              value={priorityFilter}
              onChange={(e) => {
                setPriorityFilter(e.target.value);
                setPage(1);
              }}
              className="py-2 px-3 bg-white/40 dark:bg-slate-900/40 border border-slate-200/85 dark:border-slate-800/85 rounded-xl text-xs outline-none text-slate-650 dark:text-slate-350 focus:border-primary-500 transition-all cursor-pointer"
            >
              <option value="">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setPage(1);
              }}
              className="py-2 px-3 bg-white/40 dark:bg-slate-900/40 border border-slate-200/85 dark:border-slate-800/85 rounded-xl text-xs outline-none text-slate-650 dark:text-slate-350 focus:border-primary-500 transition-all cursor-pointer"
            >
              <option value="">All Categories</option>
              <option value="feature">Feature</option>
              <option value="bug">Bug</option>
              <option value="marketing">Marketing</option>
              <option value="design">Design</option>
              <option value="other">Other</option>
            </select>

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="py-2 px-3 bg-white/40 dark:bg-slate-900/40 border border-slate-200/85 dark:border-slate-800/85 rounded-xl text-xs outline-none text-slate-650 dark:text-slate-350 focus:border-primary-500 transition-all cursor-pointer"
            >
              <option value="-createdAt">Newest First</option>
              <option value="createdAt">Oldest First</option>
              <option value="title">Title (A-Z)</option>
              <option value="-title">Title (Z-A)</option>
            </select>
          </div>

          {/* New Task Button */}
          <Button onClick={handleOpenCreateModal} variant="primary" className="gap-2 shrink-0">
            <FiPlus className="w-4 h-4" />
            New Task
          </Button>

        </div>
      </GlassCard>

      {/* 3. TASKS CONTENT PANEL */}
      {loading ? (
        <SkeletonLoader type="card" count={3} />
      ) : tasks.length === 0 ? (
        /* Empty State */
        <GlassCard className="py-16 text-center flex flex-col items-center justify-center border-dashed" hoverable={false}>
          <div className="p-4.5 rounded-full bg-slate-100 dark:bg-slate-850/80 text-slate-400 mb-4">
            <FiLayers className="w-10 h-10" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">No tasks found</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mt-1 mb-6 leading-relaxed">
            There are no tasks that match your active search filter options. Clear your filters or create a new task to get started.
          </p>
          <Button onClick={handleOpenCreateModal} variant="glass" className="gap-2">
            <FiPlus className="w-4 h-4" />
            Create Your First Task
          </Button>
        </GlassCard>
      ) : (
        /* Tasks List Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.map((task) => (
            <GlassCard key={task._id} className="flex flex-col justify-between" hoverable={true}>
              <div>
                {/* Header */}
                <div className="flex justify-between items-start gap-4 mb-3">
                  <Badge type="category" value={task.category} />
                  <div className="flex gap-2">
                    <Badge type="priority" value={task.priority} />
                    <Badge type="status" value={task.status} />
                  </div>
                </div>

                {/* Title & Desc */}
                <h4 className="text-base font-bold text-slate-900 dark:text-white leading-tight mb-2 truncate">
                  {task.title}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed mb-6">
                  {task.description || 'No description provided.'}
                </p>
              </div>

              {/* Card Footer (Author & Actions) */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-850">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-6 h-6 rounded-full bg-gradient-to-tr ${getAvatarGradient(
                      task.owner?.avatar || 'avatar-1'
                    )} flex items-center justify-center text-[10px] text-white font-bold`}
                  >
                    {(task.owner?.name || user.name).charAt(0).toUpperCase()}
                  </div>
                  <span className="text-[10px] text-slate-450 dark:text-slate-500 truncate max-w-20">
                    {task.owner?.name || user.name}
                  </span>
                </div>

                {/* Edit / Delete Buttons */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenEditModal(task)}
                    className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-500 hover:text-primary-500 transition-colors"
                    title="Edit Task"
                  >
                    <FiEdit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDeleteTask(task._id)}
                    className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/20 text-slate-500 hover:text-red-650 transition-colors"
                    title="Delete Task"
                  >
                    <FiTrash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {/* 4. PAGINATION CONTROLS BAR */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-slate-200/50 dark:border-slate-800/50">
          <p className="text-xs text-slate-450 dark:text-slate-500">
            Showing <span className="font-semibold text-slate-700 dark:text-slate-300">{(page - 1) * 6 + 1}</span> to{' '}
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {Math.min(page * 6, totalItems)}
            </span>{' '}
            of <span className="font-semibold text-slate-700 dark:text-slate-300">{totalItems}</span> tasks
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page === 1}
              className="p-2 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white/40 dark:bg-slate-900/40 text-slate-600 dark:text-slate-400 hover:bg-white hover:text-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-all"
            >
              <FiChevronLeft className="w-4 h-4" />
            </button>
            
            {Array.from({ length: totalPages }).map((_, index) => {
              const p = index + 1;
              return (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-10 h-10 rounded-xl text-xs font-semibold transition-all ${
                    page === p
                      ? 'bg-primary-500 text-white shadow-md'
                      : 'border border-slate-200/80 dark:border-slate-800/80 bg-white/40 dark:bg-slate-900/40 text-slate-655 dark:text-slate-400 hover:bg-white hover:text-slate-800'
                  }`}
                >
                  {p}
                </button>
              );
            })}

            <button
              onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={page === totalPages}
              className="p-2 rounded-xl border border-slate-200/80 dark:border-slate-800/80 bg-white/40 dark:bg-slate-900/40 text-slate-600 dark:text-slate-400 hover:bg-white hover:text-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-all"
            >
              <FiChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 5. CREATE / EDIT DIALOG MODAL */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingTask ? 'Edit Task Details' : 'Track New Task'}
      >
        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4.5">
          <Input
            label="Task Title"
            placeholder="e.g. Design Landing Page layout"
            required
            error={errors.title}
            {...register('title', { required: 'Title is required' })}
          />

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold text-slate-650 dark:text-slate-400">
              Task Description
            </label>
            <textarea
              placeholder="Provide a detailed outline of this task's scope..."
              rows={3}
              className={`w-full py-2.5 px-4 bg-white/40 dark:bg-slate-900/40 border rounded-xl text-sm font-medium transition-all outline-none resize-none
                ${
                  errors.description
                    ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                    : 'border-slate-200/80 dark:border-slate-800/80 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/25'
                }
                text-slate-900 dark:text-white placeholder:text-slate-450 dark:placeholder:text-slate-600`}
              {...register('description')}
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-650 dark:text-slate-400">
                Category
              </label>
              <select
                {...register('category')}
                className="py-2.5 px-3 bg-white/40 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/80 rounded-xl text-sm outline-none text-slate-905 dark:text-white focus:border-primary-500 transition-all cursor-pointer"
              >
                <option value="feature">Feature</option>
                <option value="bug">Bug</option>
                <option value="marketing">Marketing</option>
                <option value="design">Design</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-650 dark:text-slate-400">
                Status
              </label>
              <select
                {...register('status')}
                className="py-2.5 px-3 bg-white/40 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/80 rounded-xl text-sm outline-none text-slate-905 dark:text-white focus:border-primary-500 transition-all cursor-pointer"
              >
                <option value="todo">Todo</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-650 dark:text-slate-400">
                Priority
              </label>
              <select
                {...register('priority')}
                className="py-2.5 px-3 bg-white/40 dark:bg-slate-900/40 border border-slate-200/80 dark:border-slate-800/80 rounded-xl text-sm outline-none text-slate-905 dark:text-white focus:border-primary-500 transition-all cursor-pointer"
              >
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {editingTask ? 'Save Changes' : 'Create Task'}
            </Button>
          </div>
        </form>
      </Modal>
      
    </div>
  );
};

export default Dashboard;
