import React, { useState, useEffect } from 'react';
import api from '../utils/api.js';
import { useToast } from '../components/Toast.jsx';
import { 
  Search, 
  Filter, 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Check, 
  Edit3, 
  Trash2, 
  Calendar,
  X,
  AlertTriangle,
  Play
} from 'lucide-react';
import GlassCard from '../components/GlassCard.jsx';
import RippleButton from '../components/RippleButton.jsx';
import FloatingActionButton from '../components/FloatingActionButton.jsx';
import { SkeletonListRow } from '../components/SkeletonLoader.jsx';

const Tasks = () => {
  const { addToast } = useToast();

  // Tasks lists & loading states
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ totalTasks: 0, totalPages: 1, currentPage: 1, limit: 8 });

  // Query parameter states
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [sortOrder, setSortOrder] = useState('createdAt:desc');
  const [page, setPage] = useState(1);

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('create'); // 'create' or 'edit'
  const [currentTaskId, setCurrentTaskId] = useState(null);
  const [taskForm, setTaskForm] = useState({
    title: '',
    description: '',
    status: 'pending',
    priority: 'medium',
    dueDate: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [savingTask, setSavingTask] = useState(false);

  // Fetch Tasks with filters
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await api.get('/api/tasks', {
        params: {
          search,
          status: statusFilter,
          priority: priorityFilter,
          sort: sortOrder,
          page,
          limit: pagination.limit
        }
      });
      setTasks(res.data.tasks);
      setPagination(res.data.pagination);
    } catch (err) {
      console.error(err);
      addToast('Failed to fetch tasks', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Trigger fetch when parameters change
  useEffect(() => {
    fetchTasks();
  }, [statusFilter, priorityFilter, sortOrder, page]);

  // Debounced Search trigger
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      setPage(1);
      fetchTasks();
    }, 450); // Debounce typing for 450ms
    return () => clearTimeout(delayDebounce);
  }, [search]);

  // Handle Input Changes
  const handleFormChange = (e) => {
    setTaskForm({ ...taskForm, [e.target.name]: e.target.value });
    if (formErrors[e.target.name]) {
      setFormErrors({ ...formErrors, [e.target.name]: '' });
    }
  };

  // Open Modal for creation
  const handleOpenCreateModal = () => {
    setModalMode('create');
    setTaskForm({
      title: '',
      description: '',
      status: 'pending',
      priority: 'medium',
      dueDate: ''
    });
    setFormErrors({});
    setIsModalOpen(true);
  };

  // Open Modal for editing
  const handleOpenEditModal = (task) => {
    setModalMode('edit');
    setCurrentTaskId(task._id);
    
    // Format Date string for date picker (YYYY-MM-DD)
    let formattedDate = '';
    if (task.dueDate) {
      formattedDate = new Date(task.dueDate).toISOString().split('T')[0];
    }

    setTaskForm({
      title: task.title,
      description: task.description || '',
      status: task.status,
      priority: task.priority,
      dueDate: formattedDate
    });
    setFormErrors({});
    setIsModalOpen(true);
  };

  // Handle task submission
  const handleSaveTask = async (e) => {
    e.preventDefault();
    setFormErrors({});

    if (!taskForm.title.trim()) {
      setFormErrors({ title: 'Task title is required' });
      return;
    }

    setSavingTask(true);
    try {
      if (modalMode === 'create') {
        await api.post('/api/tasks', taskForm);
        addToast(`Task "${taskForm.title}" created successfully!`, 'success');
      } else {
        await api.put(`/api/tasks/${currentTaskId}`, taskForm);
        addToast(`Task "${taskForm.title}" updated successfully!`, 'success');
      }
      setIsModalOpen(false);
      fetchTasks();
    } catch (err) {
      const errs = err.response?.data?.errors || {};
      setFormErrors(errs);
      addToast(err.response?.data?.message || 'Failed to save task', 'error');
    } finally {
      setSavingTask(false);
    }
  };

  // Inline status check toggle
  const handleToggleStatus = async (task) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    try {
      await api.put(`/api/tasks/${task._id}`, { status: newStatus });
      addToast(`Status updated to "${newStatus}"`, 'success');
      fetchTasks();
    } catch (err) {
      addToast('Failed to update task status', 'error');
    }
  };

  // Delete Task
  const handleDeleteTask = async (taskId, taskTitle) => {
    if (!window.confirm(`Are you sure you want to delete "${taskTitle}"?`)) return;
    try {
      await api.delete(`/api/tasks/${taskId}`);
      addToast('Task deleted successfully', 'success');
      fetchTasks();
    } catch (err) {
      addToast('Failed to delete task', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Filter and Search Bar Panel */}
      <GlassCard hover={false} className="p-4 border-zinc-200/5 bg-[var(--bg-glass)]">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[var(--text-secondary)]">
              <Search className="w-4.5 h-4.5" />
            </span>
            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="block w-full pl-10 pr-4 py-2.5 text-sm rounded-xl glass-input"
            />
          </div>

          {/* Filters and sorting selection */}
          <div className="flex flex-wrap gap-3 w-full md:w-auto items-center justify-end">
            
            {/* Status Select */}
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => { setPage(1); setStatusFilter(e.target.value); }}
                className="appearance-none pr-9 pl-4 py-2.5 text-xs font-semibold rounded-xl bg-white/5 border border-zinc-200/5 text-[var(--text-primary)] focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] pointer-events-none" />
            </div>

            {/* Priority Select */}
            <div className="relative">
              <select
                value={priorityFilter}
                onChange={(e) => { setPage(1); setPriorityFilter(e.target.value); }}
                className="appearance-none pr-9 pl-4 py-2.5 text-xs font-semibold rounded-xl bg-white/5 border border-zinc-200/5 text-[var(--text-primary)] focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="">All Priorities</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] pointer-events-none" />
            </div>

            {/* Sorting Select */}
            <div className="relative">
              <select
                value={sortOrder}
                onChange={(e) => { setPage(1); setSortOrder(e.target.value); }}
                className="appearance-none pr-9 pl-4 py-2.5 text-xs font-semibold rounded-xl bg-white/5 border border-zinc-200/5 text-[var(--text-primary)] focus:outline-none focus:border-indigo-500 cursor-pointer"
              >
                <option value="createdAt:desc">Newest First</option>
                <option value="createdAt:asc">Oldest First</option>
                <option value="dueDate:asc">Due Date (Asc)</option>
                <option value="dueDate:desc">Due Date (Desc)</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] pointer-events-none" />
            </div>
            
            <RippleButton
              onClick={handleOpenCreateModal}
              className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs shadow-lg shadow-indigo-600/10 flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Add Task</span>
            </RippleButton>
          </div>
        </div>
      </GlassCard>

      {/* Task List Content */}
      <GlassCard hover={false} className="border-zinc-200/5 p-0 overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <SkeletonListRow key={i} />
            ))}
          </div>
        ) : tasks.length === 0 ? (
          <div className="text-center py-16 px-4">
            <h3 className="text-lg font-bold text-[var(--text-primary)]">No tasks found</h3>
            <p className="text-sm text-[var(--text-secondary)] mt-1.5">
              Try adjusting your filters, searching for keywords, or create a new action item!
            </p>
          </div>
        ) : (
          <div className="divide-y divide-zinc-200/5">
            {tasks.map((task) => {
              const isOverdue = 
                task.status !== 'completed' && 
                task.dueDate && 
                new Date(task.dueDate) < new Date();

              return (
                <div 
                  key={task._id} 
                  className={`flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 gap-4 transition-colors duration-200 hover:bg-white/1.5`}
                >
                  <div className="flex items-start gap-4 flex-grow w-full overflow-hidden">
                    {/* Inline Checkbox Button */}
                    <button
                      onClick={() => handleToggleStatus(task)}
                      className={`w-6 h-6 rounded-lg border-2 mt-0.5 flex-shrink-0 flex items-center justify-center transition-all cursor-pointer ${
                        task.status === 'completed'
                          ? 'bg-emerald-500 border-emerald-500 text-white shadow-md'
                          : 'border-zinc-700 hover:border-indigo-500 text-transparent'
                      }`}
                      title={task.status === 'completed' ? 'Mark Incomplete' : 'Mark Complete'}
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3px]" />
                    </button>

                    {/* Title and Description */}
                    <div className="overflow-hidden flex-grow">
                      <h3 className={`text-sm font-bold truncate text-[var(--text-primary)] ${
                        task.status === 'completed' ? 'line-through text-[var(--text-secondary)] font-medium' : ''
                      }`}>
                        {task.title}
                      </h3>
                      <p className={`text-xs mt-1 truncate ${
                        task.status === 'completed' ? 'text-zinc-600' : 'text-[var(--text-secondary)]'
                      }`}>
                        {task.description || 'No description provided'}
                      </p>

                      {/* Due Date tag */}
                      {task.dueDate && (
                        <div className={`inline-flex items-center gap-1.5 mt-2 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                          isOverdue 
                            ? 'bg-rose-500/10 text-rose-500 border border-rose-500/25 animate-pulse'
                            : 'bg-zinc-800 text-[var(--text-secondary)] border border-zinc-200/5'
                        }`}>
                          <Calendar className="w-3 h-3" />
                          <span>Due: {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                          {isOverdue && <span className="ml-1 text-[8px] font-extrabold uppercase bg-rose-500 text-white px-1.5 py-0.2 rounded">Overdue</span>}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Actions (Pills & Buttons) */}
                  <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto mt-2 sm:mt-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-zinc-200/5">
                    {/* Status badge */}
                    <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider ${
                      task.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' :
                      task.status === 'in-progress' ? 'bg-indigo-500/10 text-indigo-500 border border-indigo-500/20' :
                      'bg-zinc-800 text-[var(--text-secondary)] border border-zinc-200/5'
                    }`}>
                      {task.status === 'in-progress' ? 'In Progress' : task.status}
                    </span>

                    {/* Priority badge */}
                    <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider ${
                      task.priority === 'high' ? 'bg-rose-500/10 text-rose-500 border border-rose-500/20' :
                      task.priority === 'medium' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                      'bg-sky-500/10 text-sky-500 border border-sky-500/20'
                    }`}>
                      {task.priority}
                    </span>

                    {/* Modify controls */}
                    <div className="flex items-center gap-1.5 ml-2">
                      <button
                        onClick={() => handleOpenEditModal(task)}
                        className="p-2 hover:bg-white/5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] rounded-lg transition-colors cursor-pointer"
                        title="Edit Task"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteTask(task._id, task.title)}
                        className="p-2 hover:bg-rose-500/10 text-[var(--text-secondary)] hover:text-rose-500 rounded-lg transition-colors cursor-pointer"
                        title="Delete Task"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </GlassCard>

      {/* Pagination Actions */}
      {!loading && pagination.totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 pt-2">
          <RippleButton
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="p-2 bg-white/5 border border-zinc-200/5 hover:bg-white/10 text-[var(--text-primary)] rounded-xl"
          >
            <ChevronLeft className="w-5 h-5" />
          </RippleButton>
          <span className="text-xs font-semibold text-[var(--text-secondary)]">
            Page <span className="font-bold text-[var(--text-primary)]">{page}</span> of {pagination.totalPages}
          </span>
          <RippleButton
            onClick={() => setPage((p) => Math.min(p + 1, pagination.totalPages))}
            disabled={page === pagination.totalPages}
            className="p-2 bg-white/5 border border-zinc-200/5 hover:bg-white/10 text-[var(--text-primary)] rounded-xl"
          >
            <ChevronRight className="w-5 h-5" />
          </RippleButton>
        </div>
      )}

      {/* Floating Action Button (FAB) */}
      <FloatingActionButton onClick={handleOpenCreateModal} />

      {/* Glassmorphic Task Modal (Create & Edit) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Modal Backdrop overlay */}
          <div 
            onClick={() => setIsModalOpen(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal Content Card */}
          <div className="w-full max-w-lg relative z-10">
            <GlassCard hover={false} className="border-zinc-200/5 bg-[var(--bg-glass)] shadow-2xl p-6">
              
              {/* Header */}
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-extrabold text-[var(--text-primary)] tracking-tight">
                  {modalMode === 'create' ? 'Create New Task' : 'Modify Task Details'}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form body */}
              <form onSubmit={handleSaveTask} className="space-y-4">
                {/* Title */}
                <div>
                  <label className="block text-xs font-extrabold uppercase text-[var(--text-secondary)] tracking-wider mb-1.5">
                    Task Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={taskForm.title}
                    onChange={handleFormChange}
                    placeholder="Enter short, descriptive title"
                    className={`block w-full px-4 py-2.5 text-sm rounded-xl glass-input ${
                      formErrors.title ? 'border-rose-500/50 focus:border-rose-500 focus:ring-rose-500/10' : ''
                    }`}
                  />
                  {formErrors.title && (
                    <span className="text-xs text-rose-500 font-semibold block mt-1">
                      {formErrors.title}
                    </span>
                  )}
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-extrabold uppercase text-[var(--text-secondary)] tracking-wider mb-1.5">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={taskForm.description}
                    onChange={handleFormChange}
                    placeholder="Details about this work item..."
                    rows="3"
                    className="block w-full px-4 py-2.5 text-sm rounded-xl glass-input resize-none"
                  />
                </div>

                {/* Status & Priority Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  {/* Status selection */}
                  <div>
                    <label className="block text-xs font-extrabold uppercase text-[var(--text-secondary)] tracking-wider mb-1.5">
                      Status
                    </label>
                    <div className="relative">
                      <select
                        name="status"
                        value={taskForm.status}
                        onChange={handleFormChange}
                        className="appearance-none w-full pr-9 pl-4 py-2.5 text-sm rounded-xl bg-white/5 border border-zinc-200/5 text-[var(--text-primary)] focus:outline-none focus:border-indigo-500 cursor-pointer"
                      >
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                      <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] pointer-events-none" />
                    </div>
                  </div>

                  {/* Priority selection */}
                  <div>
                    <label className="block text-xs font-extrabold uppercase text-[var(--text-secondary)] tracking-wider mb-1.5">
                      Priority
                    </label>
                    <div className="relative">
                      <select
                        name="priority"
                        value={taskForm.priority}
                        onChange={handleFormChange}
                        className="appearance-none w-full pr-9 pl-4 py-2.5 text-sm rounded-xl bg-white/5 border border-zinc-200/5 text-[var(--text-primary)] focus:outline-none focus:border-indigo-500 cursor-pointer"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                      <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)] pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Due Date */}
                <div>
                  <label className="block text-xs font-extrabold uppercase text-[var(--text-secondary)] tracking-wider mb-1.5">
                    Due Date
                  </label>
                  <input
                    type="date"
                    name="dueDate"
                    value={taskForm.dueDate}
                    onChange={handleFormChange}
                    className="block w-full px-4 py-2.5 text-sm rounded-xl glass-input cursor-pointer"
                  />
                </div>

                {/* Actions */}
                <div className="flex gap-3 pt-4 justify-end">
                  <RippleButton
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-5 py-2.5 bg-white/5 border border-zinc-200/5 hover:bg-white/10 text-[var(--text-primary)] font-semibold rounded-xl text-sm"
                  >
                    Cancel
                  </RippleButton>
                  <RippleButton
                    type="submit"
                    disabled={savingTask}
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm flex items-center gap-1.5 shadow-lg shadow-indigo-600/10"
                  >
                    {savingTask ? (
                      <div className="w-4.5 h-4.5 border-2 border-white/35 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>{modalMode === 'create' ? 'Create Task' : 'Save Changes'}</span>
                      </>
                    )}
                  </RippleButton>
                </div>
              </form>

            </GlassCard>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;
export { Tasks };
