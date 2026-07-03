const Item = require('../models/item.model');

// @desc    Create a new item (Task)
// @route   POST /api/items
// @access  Private
exports.createItem = async (req, res, next) => {
  try {
    const { title, description, category, status, priority } = req.body;

    const item = await Item.create({
      title,
      description,
      category: category || 'other',
      status: status || 'todo',
      priority: priority || 'medium',
      owner: req.user._id, // Owner is current authenticated user
    });

    res.status(201).json({
      success: true,
      item,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all items (Tasks) with search, filter, sort, pagination
// @route   GET /api/items
// @access  Private
exports.getItems = async (req, res, next) => {
  try {
    // 1. Build Query
    let query = {};

    // Standard users can only view their own items, admins can view all
    if (req.user.role !== 'admin') {
      query.owner = req.user._id;
    }

    // Search filter
    if (req.query.search) {
      query.$text = { $search: req.query.search };
    }

    // Specific filters
    if (req.query.status) {
      query.status = req.query.status;
    }
    if (req.query.priority) {
      query.priority = req.query.priority;
    }
    if (req.query.category) {
      query.category = req.query.category;
    }

    // 2. Sorting
    let sortBy = '-createdAt'; // Default sorting
    if (req.query.sort) {
      // e.g. sort=title (ascending), sort=-title (descending)
      sortBy = req.query.sort;
    }

    // 3. Pagination Setup
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const skipIndex = (page - 1) * limit;

    // 4. Execute Query
    // Use populate to fetch details of the owner
    const items = await Item.find(query)
      .sort(sortBy)
      .skip(skipIndex)
      .limit(limit)
      .populate('owner', 'name email avatar');

    const totalItems = await Item.countDocuments(query);
    const totalPages = Math.ceil(totalItems / limit);

    // 5. Gather Stats for Dashboard
    // Count stats based on the exact same access restrictions (user vs admin)
    const statsQuery = {};
    if (req.user.role !== 'admin') {
      statsQuery.owner = req.user._id;
    }
    const todoCount = await Item.countDocuments({ ...statsQuery, status: 'todo' });
    const inProgressCount = await Item.countDocuments({ ...statsQuery, status: 'in-progress' });
    const completedCount = await Item.countDocuments({ ...statsQuery, status: 'completed' });
    const totalCount = todoCount + inProgressCount + completedCount;

    res.status(200).json({
      success: true,
      count: items.length,
      pagination: {
        totalItems,
        totalPages,
        currentPage: page,
        limit,
      },
      stats: {
        total: totalCount,
        todo: todoCount,
        inProgress: inProgressCount,
        completed: completedCount,
      },
      items,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single item
// @route   GET /api/items/:id
// @access  Private
exports.getItemById = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id).populate('owner', 'name email avatar');

    if (!item) {
      return res.status(404).json({
        success: false,
        error: 'Task not found',
      });
    }

    // Ownership check (restricted to owner or admin)
    if (item.owner._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to access this task',
      });
    }

    res.status(200).json({
      success: true,
      item,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update item
// @route   PUT /api/items/:id
// @access  Private
exports.updateItem = async (req, res, next) => {
  try {
    let item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        error: 'Task not found',
      });
    }

    // Ownership check (restricted to owner or admin)
    if (item.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to update this task',
      });
    }

    // Update item
    item = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate('owner', 'name email avatar');

    res.status(200).json({
      success: true,
      item,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete item
// @route   DELETE /api/items/:id
// @access  Private
exports.deleteItem = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        error: 'Task not found',
      });
    }

    // Ownership check (restricted to owner or admin)
    if (item.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: 'Not authorized to delete this task',
      });
    }

    await Item.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      id: req.params.id,
    });
  } catch (err) {
    next(err);
  }
};
