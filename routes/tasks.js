const express = require('express');
const Task = require('../models/Task');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ tasks });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { title } = req.body;
    if (!title || !String(title).trim()) {
      return res.status(400).json({ message: 'Title is required' });
    }
    const task = await Task.create({
      title: String(title).trim(),
      user: req.user._id,
    });
    res.status(201).json({ task });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
