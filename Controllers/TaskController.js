const catchAsyncErrors = require("../Middleware/catchAsyncErrors");
const TeamTask = require("../Model/TeamTask");
const ErrorHandler = require("../utiles/Errorhandler");
const Team=require("../Model/TeamModel")
const mongoose=require("mongoose")

// Create a task for a team

exports.createTeamTask = catchAsyncErrors(async (req, res, next) => {
  const { teamId, userId } = req.params;

  if (!teamId) {
    return next(new ErrorHandler("Please provide team Id", 400));
  }

  const data = {
    ...req.body,
    teamId,
    attachments: req?.filesUploaded?.[0]?.url,
    assignedBy: userId,
  };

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

  if (!taskId.match(/^[0-9a-fA-F]{24}$/)) {
    return next(new ErrorHandler("Invalid Task ID", 400));
  }

  const updateData = {
    ...req.body,
  };

  if (req?.filesUploaded?.[0]?.url) {
    updateData.attachments = req.filesUploaded[0].url;
  }

  const teamTask = await TeamTask.findByIdAndUpdate(taskId, updateData, {
    new: true,
    runValidators: true,
  }).populate({
    path: "assignedMembers",
    model: "User",
  });

  if (!teamTask) {
    return next(new ErrorHandler("Task not found", 404));
  }

  res.status(200).json({
    success: true,
    teamTask,
    message: "Team Task updated successfully",
  });
});


exports.getAllTeamTasks = catchAsyncErrors(async (req, res, next) => {
  const { teamId, status } = req.params;

  if (!teamId) {
    return next(new ErrorHandler("Please provide team ID", 400));
  }

  const query = { teamId };
  if (status) query.status = status;

  const teamTasks = await TeamTask.find(query).populate({
    path: "assignedMembers",
    model: "User",
  });

  if (!teamTasks || teamTasks.length === 0) {
    return next(new ErrorHandler("No tasks found for this team", 404));
  }

  res.status(200).json({
    success: true,
    teamTasks,
    message: "Team tasks fetched successfully",
  });
});

exports.getUserTasks = catchAsyncErrors(async (req, res, next) => {
  const { userId, status } = req.params;

  if (!userId) {
    return next(new ErrorHandler("Please provide user ID", 400));
  }

  const query = { assignedMembers: { $in: [userId] } };
  if (status) query.status = status;

  const userTasks = await TeamTask.find(query).populate({
    path: "assignedMembers",
    model: "User",
  });

  if (!userTasks || userTasks.length === 0) {
    return next(new ErrorHandler("No tasks found for this user", 404));
  }

  res.status(200).json({
    success: true,
    userTasks,
    message: "User tasks fetched successfully",
  });
});

exports.changeTaskStatus = catchAsyncErrors(async (req, res, next) => {
  const { taskId } = req.params;
  const { status } = req.body;

  if (!status) {
    return next(new ErrorHandler("Please provide a status value", 400));
  }

  const updatedTask = await TeamTask.findByIdAndUpdate(
    taskId,
    { status },
    { new: true, runValidators: true }
  ).populate({ path: "assignedMembers", model: "User" });

  if (!updatedTask) {
    return next(new ErrorHandler("Task not found", 404));
  }

  res.status(200).json({
    success: true,
    teamTask: updatedTask,
    message: "Task status updated successfully",
  });
});

exports.uploadUserTaskFile = catchAsyncErrors(async (req, res, next) => {
  const { taskId } = req.params;

  if (!taskId) {
    return next(new ErrorHandler("Please provide task ID", 400));
  }

  const uploadedFiles = req.filesUploaded?.userTasks;

  if (!uploadedFiles || uploadedFiles.length === 0) {
    return next(new ErrorHandler("No file uploaded", 400));
  }

  const task = await TeamTask.findById(taskId);
  if (!task) {
    return next(new ErrorHandler("Task not found", 404));
  }

  const uploaderId = req.user?._id;
  if (!uploaderId) {
    return next(new ErrorHandler("Unauthorized: User not found", 401));
  }

  // Enrich each file with uploader details
  const enrichedFiles = uploadedFiles.map((file) => ({
    ...file,
    uploadedBy: uploaderId,
    uploadedAt: new Date(),
  }));

  task.attachments = task.attachments || [];
  task.attachments.push(...enrichedFiles);
  await task.save();

  res.status(200).json({
    success: true,
    task,
    message: "File(s) uploaded and attached to task successfully",
  });
});

exports.getCompletedTasksByTeam = async (req, res, next) => {
  try {
    const { societyId } = req.params;

    if (!societyId) {
      return next(new ErrorHandler("Society ID is required", 400));
    }

    const teams = await Team.find({ societyId });

    if (!teams || teams.length === 0) {
      return res.status(404).json({ message: "No teams found for this society." });
    }

    const teamIds = teams.map(team => team._id);

    // Step 2: Get all completed tasks for these teams
    const completedTasks = await TeamTask.find({
      teamId: { $in: teamIds },
      status: "completed",
    })
      .populate("teamId", "name")
      .populate("assignedBy", "name email") 
      .populate("assignedMembers", "name email"); 

    // Step 3: Group by team
    const groupedByTeam = {};

    completedTasks.forEach(task => {
  const teamName = task.teamId.name;

  if (!groupedByTeam[teamName]) {
    groupedByTeam[teamName] = 0;
  }

  groupedByTeam[teamName] += 1;
});

    const result= Object.entries(groupedByTeam).map(([name, count]) => ({
       name,
       count,
    }));
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

exports.getCompletedTasksPerMonth = async (req, res, next) => {
  try {
    const { societyId } = req.params;

    if (!societyId) {
      return res.status(400).json({
        success: false,
        message: "Society ID is required",
      });
    }

    const ObjectId = mongoose.Types.ObjectId;

    const results = await TeamTask.aggregate([
      // Join with Team to access societyId
      {
        $lookup: {
          from: "teams", // collection name in lowercase and plural
          localField: "teamId",
          foreignField: "_id",
          as: "team",
        },
      },
      // Unwind team array
      { $unwind: "$team" },
      // Match only completed tasks of the specific society
      {
        $match: {
          "team.societyId": new ObjectId(societyId),
          status: "completed",
        },
      },
      // Group by year and month of the `updatedAt` (or `createdAt`)
      {
        $group: {
          _id: {
            year: { $year: "$updatedAt" },
            month: { $month: "$updatedAt" },
          },
          count: { $sum: 1 },
        },
      },
      // Sort by year and month ascending
      {
        $sort: {
          "_id.year": 1,
          "_id.month": 1,
        },
      },
    ]);

    // Format the output
    const formattedResults = results.map((item) => ({
      year: item._id.year,
      month: item._id.month,
      count: item.count,
    }));

    res.status(200).json({
      success: true,
      tasksCompletedPerMonth: formattedResults,
    });
  } catch (error) {
    next(error);
  }
};
