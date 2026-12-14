const mongoose = require("mongoose");
const Task = require("../models/Task");
const asyncHandler = require("../utils/asyncHandler");

exports.createTask = asyncHandler(async (req, res) => {
  const task = await Task.create(req.body);
  res.status(201).json({ success: true, data: task });
});

exports.getTasks = asyncHandler(async (req, res) => {
  const filter = {};

  if (req.query.completed !== undefined) {
    if (!["true", "false"].includes(req.query.completed)) {
      return res.status(400).json({
        success: false,
        message: "The completed query parameter must be true or false."
      });
    }
    filter.isCompleted = req.query.completed === "true";
  }

  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: tasks.length, data: tasks });
});

exports.getTaskById = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid task ID format." });
  }

  const task = await Task.findById(req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found." });
  }

  res.status(200).json({ success: true, data: task });
});

exports.updateTask = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid task ID format." });
  }

  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { $set: req.body },
    { new: true, runValidators: true }
  );

  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found." });
  }

  res.status(200).json({ success: true, data: task });
});

exports.deleteTask = asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Invalid task ID format." });
  }

  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) {
    return res.status(404).json({ success: false, message: "Task not found." });
  }

  res.status(200).json({
    success: true,
    message: "Task deleted successfully.",
    data: task
  });
});
