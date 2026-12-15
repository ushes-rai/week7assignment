//ushes
const express = require('express');
const mongoose = require('mongoose');
const Task = require('../models/Task');

const router = express.Router();

// CREATE a new task (POST /api/tasks)
router.post('/', async (req, res, next) => {
  try {
    const { title, description, isCompleted, dueDate } = req.body;

    if (!title || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ message: 'Task title is required' });
    }

    const newTask = await Task.create({
      title,
      description,
      isCompleted,
      dueDate,
    });

    res.status(201).json(newTask);
  } catch (error) {
    next(error);
  }
});

// READ ALL tasks with optional ?completed=true or ?completed=false (GET /api/tasks)
router.get('/', async (req, res, next) => {
  try {
    const filter = {};

    if (req.query.completed === 'true') {
      filter.isCompleted = true;
    } else if (req.query.completed === 'false') {
      filter.isCompleted = false;
    }

    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    next(error);
  }
});

// READ INDIVIDUAL task by ID (GET /api/tasks/:id)
router.get('/:id', async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.status(200).json(task);
  } catch (error) {
    next(error);
  }
});

// UPDATE task by ID (PUT /api/tasks/:id and PATCH /api/tasks/:id)
const updateTask = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (
      req.body.title !== undefined &&
      (typeof req.body.title !== 'string' || req.body.title.trim() === '')
    ) {
      return res.status(400).json({ message: 'Task title cannot be empty' });
    }

    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.status(200).json(updatedTask);
  } catch (error) {
    next(error);
  }
};

router.put('/:id', updateTask);
router.patch('/:id', updateTask);

// DELETE task by ID (DELETE /api/tasks/:id)
router.delete('/:id', async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const deletedTask = await Task.findByIdAndDelete(req.params.id);

    if (!deletedTask) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
