import Task from '../models/Task.js';
import ActivityLog from '../models/ActivityLog.js';

// Create a new task
export const createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    if (!title || title.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: { title: 'Task title is required' }
      });
    }

    const task = await Task.create({
      user: req.user.id,
      title: title.trim(),
      description: description || '',
      status: status || 'pending',
      priority: priority || 'medium',
      dueDate: dueDate ? new Date(dueDate) : null
    });

    await ActivityLog.create({
      user: req.user.id,
      action: 'CREATE_TASK',
      details: `Created task "${task.title}"`,
      ipAddress: req.ip || 'unknown'
    });

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      task
    });
  } catch (error) {
    next(error);
  }
};

// Get all tasks (with filters, search, pagination, and sorting)
export const getTasks = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { search, status, priority, sort, page = 1, limit = 10 } = req.query;

    const query = { user: userId };

    // Filtering by Status
    if (status) {
      query.status = status;
    }

    // Filtering by Priority
    if (priority) {
      query.priority = priority;
    }

    // Keyword Search (in Title or Description)
    if (search && search.trim() !== '') {
      const searchRegex = { $regex: search.trim(), $options: 'i' };
      query.$or = [
        { title: searchRegex },
        { description: searchRegex }
      ];
    }

    // Pagination
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skipNum = (pageNum - 1) * limitNum;

    // Sorting
    let sortObj = { createdAt: -1 }; // Default: Newest first
    if (sort) {
      const [field, order] = sort.split(':');
      sortObj = { [field]: order === 'desc' ? -1 : 1 };
    }

    // Query execution
    const tasks = await Task.find(query)
      .sort(sortObj)
      .skip(skipNum)
      .limit(limitNum);

    const totalTasks = await Task.countDocuments(query);
    const totalPages = Math.ceil(totalTasks / limitNum);

    res.status(200).json({
      success: true,
      count: tasks.length,
      pagination: {
        totalTasks,
        totalPages,
        currentPage: pageNum,
        limit: limitNum
      },
      tasks
    });
  } catch (error) {
    next(error);
  }
};

// Get a single task by ID
export const getTaskById = async (req, res, next) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    // Check ownership
    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ success: false, message: 'Unauthorized access to this task' });
    }

    res.status(200).json({ success: true, task });
  } catch (error) {
    next(error);
  }
};

// Update a task
export const updateTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate } = req.body;
    const taskId = req.params.id;

    let task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    // Check ownership
    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ success: false, message: 'Unauthorized access to this task' });
    }

    // Server-side Validation for Title
    if (title !== undefined && title.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: { title: 'Task title cannot be empty' }
      });
    }

    // Build update object
    const updateData = {};
    if (title !== undefined) updateData.title = title.trim();
    if (description !== undefined) updateData.description = description;
    if (status !== undefined) updateData.status = status;
    if (priority !== undefined) updateData.priority = priority;
    if (dueDate !== undefined) updateData.dueDate = dueDate ? new Date(dueDate) : null;

    const updatedTask = await Task.findByIdAndUpdate(taskId, updateData, { new: true });

    // Custom activity descriptions for tracking completion
    let activityAction = 'UPDATE_TASK';
    let activityDetails = `Updated task "${updatedTask.title}"`;
    if (status === 'completed' && task.status !== 'completed') {
      activityAction = 'COMPLETE_TASK';
      activityDetails = `Completed task "${updatedTask.title}"`;
    }

    await ActivityLog.create({
      user: req.user.id,
      action: activityAction,
      details: activityDetails,
      ipAddress: req.ip || 'unknown'
    });

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      task: updatedTask
    });
  } catch (error) {
    next(error);
  }
};

// Delete a task
export const deleteTask = async (req, res, next) => {
  try {
    const taskId = req.params.id;

    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    // Check ownership
    if (task.user.toString() !== req.user.id) {
      return res.status(401).json({ success: false, message: 'Unauthorized access to this task' });
    }

    await Task.findByIdAndDelete(taskId);

    await ActivityLog.create({
      user: req.user.id,
      action: 'DELETE_TASK',
      details: `Deleted task "${task.title}"`,
      ipAddress: req.ip || 'unknown'
    });

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Get Dashboard Summary / Stats
export const getTaskStats = async (req, res, next) => {
  try {
    const userId = req.user.id;

    // Fetch all user's tasks to calculate stats (fast enough for typical personal dashboards)
    const allTasks = await Task.find({ user: userId });

    const totalTasks = allTasks.length;
    const completedTasks = allTasks.filter(t => t.status === 'completed').length;
    const pendingTasks = allTasks.filter(t => t.status === 'pending').length;
    const inProgressTasks = allTasks.filter(t => t.status === 'in-progress').length;

    // Overdue tasks (status not completed AND due date is in the past)
    const now = new Date();
    const overdueTasks = allTasks.filter(t => 
      t.status !== 'completed' && 
      t.dueDate && 
      new Date(t.dueDate) < now
    ).length;

    // Distribution by priority
    const priorityStats = {
      low: allTasks.filter(t => t.priority === 'low').length,
      medium: allTasks.filter(t => t.priority === 'medium').length,
      high: allTasks.filter(t => t.priority === 'high').length
    };

    // Completion percentage
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    res.status(200).json({
      success: true,
      stats: {
        totalTasks,
        completedTasks,
        pendingTasks,
        inProgressTasks,
        overdueTasks,
        completionRate,
        priorityStats
      }
    });
  } catch (error) {
    next(error);
  }
};
