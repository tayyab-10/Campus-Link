const catchAsyncErrors = require("../Middleware/catchAsyncErrors");
const TeamTask = require("../Model/TeamTask");
const ErrorHandler = require("../utiles/Errorhandler");

// Create a task for a team

exports.createTeamTask = catchAsyncErrors(async (req, res, next) => {
  const { teamId, userId } = req.params;
  if (!teamId) return next(new ErrorHandler("Please provide team Id", 400));
  const data = { ...req.body, teamId, assignedBy: userId };
  const teamTask = await TeamTask.create(data);
  res.status(201).json({
    success: true,
    teamTask,
    message: "Team Task created successfully",
  });
});

// Update task for a team

exports.updateTeamTask = catchAsyncErrors(async (req, res, next) => {
  const { taskId } = req.params;
  const teamTask = await TeamTask.findByIdAndUpdate(taskId, req.body, {
    new: true,
    runValidators: true,
  }).populate({ path: "assignedMembers",model: "User" });;
  if (!teamTask) return next(new ErrorHandler("Task not found", 404));
  res.status(200).json({
    success: true,
    teamTask,
    message: "Team Task updated successfully",
  });
});

// Get all tasks for a team

exports.getAllTeamTasks = catchAsyncErrors(async (req, res, next) => {
  const { teamId, status } = req.params;
  if (!teamId) return next(new ErrorHandler("Please provide team Id", 400));
  let teamTasks;
  if (status) teamTasks = await TeamTask.find({ teamId, status }).populate({ path: "assignedMembers",model: "User" });
  else teamTasks = await TeamTask.find({ teamId }).populate({ path: "assignedMembers",model: "User" });
  if (!teamTasks) return next(new ErrorHandler("Tasks not found", 404));
  res.status(200).json({
    success: true,
    teamTasks,
    message: "Team Tasks fetched successfully",
  });
});

// Get all tasks for a team

exports.getUserTasks = catchAsyncErrors(async (req, res, next) => {
  const { userId, status } = req.params;
  if (!userId) return next(new ErrorHandler("Please provide team Id", 400));
  let userTasks;
  if (status)
    userTasks = await TeamTask.find({
      assignedMembers: { $in: [userId] },
      status,
    }).populate({ path: "assignedMembers",model: "User" });
  else
    userTasks = await TeamTask.find({
      assignedMembers: { $in: [userId] },
    }).populate({ path: "assignedMembers",model: "User" });
  if (!userTasks) return next(new ErrorHandler("Tasks not found", 404));
  res.status(200).json({
    success: true,
    userTasks,
    message: "User Tasks fetched successfully",
  });
});

// Change status of task

exports.changeTaskStatus = catchAsyncErrors(async (req, res, next) => {
  const { taskId } = req.params;
  const { status } = req.body;
  const teamTask = await TeamTask.findByIdAndUpdate(
    taskId,
    { status },
    { new: true }
  ).populate({ path: "assignedMembers",model: "User" });;
  if (!teamTask) return next(new ErrorHandler("Task not found", 404));
  res.status(200).json({
    success: true,
    teamTask,
    message: "Task status updated successfully",
  });
});
