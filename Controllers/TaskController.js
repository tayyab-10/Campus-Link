const catchAsyncErrors = require("../Middleware/catchAsyncErrors");
const TeamTask = require("../Model/TeamTask");
const ErrorHandler = require("../utiles/Errorhandler");
const Team=require("../Model/TeamModel")
const SocietyMember=require("../Model/SocietyMember")
const mongoose=require("mongoose")
const withTransaction = require("../utiles/withTransaction");
const Notification = require("../Model/NotificationModel");

const TeamMember = require("../Model/TeamMember");
const User = require("../Model/userModel");
const { assign } = require("nodemailer/lib/shared");

// Helper to notify users
async function notifyUsers(userIds, notification) {
  const notifications = userIds.map(userId => ({ ...notification, userId }));
  await Notification.insertMany(notifications);
}

// Create a task for a team

exports.createTeamTask = catchAsyncErrors(async (req, res, next) => {
  await withTransaction(async (session) => {
    const { teamId, userId } = req.params;

    if (!teamId) {
      return next(new ErrorHandler("Please provide team Id", 400));
    }

    // Convert assignedMembers (userId array) to TeamMember _id array using societyMemberId
    let assignedMembers = req.body.assignedMembers;
    if (Array.isArray(assignedMembers) && assignedMembers.length > 0) {
      // Find TeamMember _ids for each userId
      const teamMemberDocs = await Promise.all(
        assignedMembers.map(async (userId) => {
          // Find the SocietyMember for this user in the team's society
          const team = await Team.findById(teamId);
          if (!team) return null;
          const societyMember = await SocietyMember.findOne({ userId, societyId: team.societyId });
          if (!societyMember) return null;
          // Find TeamMember by societyMemberId
          const member = await TeamMember.findOne({ teamId, societyMemberId: societyMember._id });
          return member ? member._id : null;
        })
      );
      assignedMembers = teamMemberDocs.filter(Boolean);
      if (assignedMembers.length === 0) {
        return next(new ErrorHandler("No valid team members found for the assigned user IDs", 400));
      }
    }

    const data = {
      ...req.body,
      teamId,
      attachments: req?.filesUploaded?.[0]?.url,
      assignedBy: userId,
      assignedMembers, // This should now be TeamMember IDs
    };

    const teamTaskArr = await TeamTask.create([data], { session });
    const teamTask = teamTaskArr[0];

    // Populate the task to get member details for notification
    const populatedTask = await TeamTask.findById(teamTask._id)
      .populate({
        path: 'assignedMembers',
        populate: {
          path: 'societyMemberId',
          populate: { path: 'userId', select: 'name email avatar university' }
        }
      })
      .session(session);

    // Notify assigned members - extract user IDs from TeamMember documents
    if (populatedTask.assignedMembers && populatedTask.assignedMembers.length > 0) {
      const userIdsToNotify = populatedTask.assignedMembers.map(member => 
        member.societyMemberId?.userId?._id
      ).filter(Boolean);
      await notifyUsers(userIdsToNotify, {
        type: "task",
        title: "New Task Assigned",
        message: `You have been assigned a new task: ${teamTask.title || teamTask._id}`,
        data: { taskId: teamTask._id, teamId },
      });
    }

    res.status(201).json({
      success: true,
      teamTask: populatedTask,
      message: "Team Task created successfully",
    });
  });
});

exports.CreateVPTask = catchAsyncErrors(async (req, res, next) => {
  await withTransaction(async (session) => {
    const { userId } = req.params;
    if (!userId) {
      return next(new ErrorHandler("Please provide user Id", 400));
    }

    const data = {
      ...req.body,
      attachments: req?.filesUploaded?.[0]?.url,
      assignedMembers: [userId],
      assignedBy: req.user?._id,
      isVPTask: true // Mark as VP task
    };

    const teamTaskArr = await TeamTask.create([data], { session });
    const teamTask = teamTaskArr[0];


    res.status(201).json({
      success: true,
      teamTask,
      message: "VP Task created successfully",
    });
  });
});

// Update task for a team

exports.updateTeamTask = catchAsyncErrors(async (req, res, next) => {
  await withTransaction(async (session) => {
    const { taskId } = req.params;

    if (!taskId.match(/^[0-9a-fA-F]{24}$/)) {
      return next(new ErrorHandler("Invalid Task ID", 400));
    }

    const updateData = {
      ...req.body,
    };

    if (req?.filesUploaded?.[0]?.url) {
      updateData.attachments = req.filesUploaded.url;
    }

    const teamTask = await TeamTask.findByIdAndUpdate(taskId, updateData, {
      new: true,
      runValidators: true,
      session
    });

    if (!teamTask) {
      return next(new ErrorHandler("Task not found", 404));
    }

    // Populate assignedMembers with user details
    const members = await TeamMember.find({ _id: { $in: teamTask.assignedMembers } })
      .populate({
        path: 'societyMemberId',
        populate: { path: 'userId', select: 'name email avatar university' }
      });
    const assignedMembers = members.map(member => ({
      memberId: member._id,
      role: member.role,
      user: member.societyMemberId?.userId || null
    }));

    // Notify assigned members about update
    if (assignedMembers.length > 0) {
      await notifyUsers(assignedMembers.map(m => m.user._id), {
        type: "task",
        title: "Task Updated",
        message: `A task assigned to you has been updated: ${teamTask.title || teamTask._id}`,
        data: { taskId: teamTask._id },
      });
    }

    res.status(200).json({
      success: true,
      teamTask: { ...teamTask.toObject(), assignedMembers },
      message: "Team Task updated successfully",
    });
  });
});

exports.getSocietyTasks = async (req, res) => {
  try {
    const { societyId } = req.params;
    const adminId = req.user?._id;

    // Get all teams belonging to this society
    const teams = await Team.find({ societyId }).select('_id');
    const teamIds = teams.map(team => team._id);

    // Get both regular team tasks and VP tasks
    const allTasks = await TeamTask.find({
      $or: [
        { teamId: { $in: teamIds } }, // Regular team tasks
        { isVPTask: true, assignedBy: adminId } // VP tasks assigned by this admin
      ]
    })
      .populate('teamId', 'name')
      .populate('assignedBy', 'name avatar')
      .sort({ createdAt: -1 });

    // Process each task to get assigned members details
    const tasksWithUserDetails = await Promise.all(allTasks.map(async (task) => {
      if (task.isVPTask) {
        // VP tasks: assignedMembers contains User IDs
        const userDocs = await User.find({ _id: { $in: task.assignedMembers } })
          .select('name email avatar university');
        const assignedMembers = userDocs.map(user => ({ user }));
        return {
          ...task.toObject(),
          assignedMembers
        };
      } else {
        // Regular tasks: assignedMembers contains TeamMember IDs
        const memberDocs = await TeamMember.find({ _id: { $in: task.assignedMembers } })
          .populate({
            path: 'societyMemberId',
            populate: { path: 'userId', select: 'name email avatar university' }
          });
        const assignedMembers = memberDocs.map(member => ({
          memberId: member._id,
          role: member.role,
          user: member.societyMemberId?.userId || null
        }));
        return {
          ...task.toObject(),
          assignedMembers
        };
      }
    }));

    res.status(200).json({
      success: true,
      message: "Society tasks fetched successfully",
      tasks: tasksWithUserDetails
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || "Internal server error"
    });
  }
};

exports.getAllTeamTasks = catchAsyncErrors(async (req, res, next) => {
  const { teamId, status } = req.params;

  if (!teamId) {
    return next(new ErrorHandler("Please provide team ID", 400));
  }

  const query = { teamId };
  if (status) query.status = status;

  const teamTasks = await TeamTask.find(query);

  if (!teamTasks || teamTasks.length === 0) {
    return next(new ErrorHandler("No tasks found for this team", 404));
  }

  // For each task, fetch assignedMembers' user details
  const teamTasksWithDetails = await Promise.all(teamTasks.map(async (task) => {
    const members = await TeamMember.find({ _id: { $in: task.assignedMembers } })
      .populate({
        path: 'societyMemberId',
        populate: { path: 'userId', select: 'name email avatar university' }
      });
    const assignedMembers = members.map(member => ({
      memberId: member._id,
      role: member.role,
      user: member.societyMemberId?.userId || null
    }));
    return {
      ...task.toObject(),
      assignedMembers
    };
  }));

  res.status(200).json({
    success: true,
    teamTasks: teamTasksWithDetails,
    message: "Team tasks fetched successfully",
  });
});

exports.getUserTasks = catchAsyncErrors(async (req, res, next) => {
  const { userId, status } = req.params;

  if (!userId) {
    return next(new ErrorHandler("Please provide user ID", 400));
  }

  // Find all TeamMember records for this user
  // Find all SocietyMember records for this user
  const societyMembers = await SocietyMember.find({ userId });
  const societyMemberIds = societyMembers.map(m => m._id);
  // Find all TeamMember records for this user's society memberships
  const memberDocs = await TeamMember.find({ societyMemberId: { $in: societyMemberIds } });
  const memberIds = memberDocs.map(m => m._id);

  if (memberIds.length === 0) {
    return next(new ErrorHandler("No team member record found for this user", 404));
  }

  const query = { assignedMembers: { $in: memberIds } };
  if (status) query.status = status;

  const userTasks = await TeamTask.find(query)
    .populate('teamId', 'name')
    .populate('assignedBy', 'name avatar')
    .sort({ createdAt: -1 });

  if (!userTasks || userTasks.length === 0) {
    return next(new ErrorHandler("No tasks found for this user", 404));
  }

  // For each task, fetch assignedMembers' user details
  const userTasksWithDetails = await Promise.all(userTasks.map(async (task) => {
    const members = await TeamMember.find({ _id: { $in: task.assignedMembers } })
      .populate({
        path: 'societyMemberId',
        populate: { path: 'userId', select: 'name email avatar university' }
      });
    const assignedMembers = members.map(member => ({
      memberId: member._id,
      role: member.role,
      user: member.societyMemberId?.userId || null
    }));
    return {
      ...task.toObject(),
      assignedMembers
    };
  }));

  res.status(200).json({
    success: true,
    userTasks: userTasksWithDetails,
    message: "User tasks fetched successfully",
  });
});

exports.changeTaskStatus = catchAsyncErrors(async (req, res, next) => {
  await withTransaction(async (session) => {
    const { taskId } = req.params;
    const { status } = req.body;

    if (!status) {
      return next(new ErrorHandler("Please provide a status value", 400));
    }

    const updatedTask = await TeamTask.findByIdAndUpdate(
      taskId,
      { status },
      { new: true, runValidators: true, session }
    );

    if (!updatedTask) {
      return next(new ErrorHandler("Task not found", 404));
    }

    // Populate assignedMembers with user details
    const members = await TeamMember.find({ _id: { $in: updatedTask.assignedMembers } })
      .populate({
        path: 'societyMemberId',
        populate: { path: 'userId', select: 'name email avatar university' }
      });
    const assignedMembers = members.map(member => ({
      memberId: member._id,
      role: member.role,
      user: member.societyMemberId?.userId || null
    }));

    // Notify assigned members about status change
    if (assignedMembers.length > 0) {
      await notifyUsers(assignedMembers.map(m => m.user?._id).filter(Boolean), {
        type: "task",
        title: "Task Status Changed",
        message: `The status of a task assigned to you has changed to: ${status}`,
        data: { taskId: updatedTask._id, status },
      });
    }

    res.status(200).json({
      success: true,
      teamTask: { ...updatedTask.toObject(), assignedMembers },
      message: "Task status updated successfully",
    });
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

// Get tasks completed per member in a society
exports.getCompletedTasksPerMember = async (req, res) => {
  try {
    const { societyId } = req.params;
    const objectIdSociety = new mongoose.Types.ObjectId(societyId);

    const tasksCompletedPerMember = await TeamTask.aggregate([
  {
    $match: { status: "completed" },
  },
  {
    $lookup: {
      from: "teams",
      localField: "teamId",
      foreignField: "_id",
      as: "team",    //The joined team object is stored as an array in the new team field.
    },
  },
  { $unwind: "$team" },//Converts the team array (which contains only one item after join) into a plain object.
  {
    $match: {
      "team.societyId": objectIdSociety,
    },
  },
  { $unwind: "$assignedMembers" },
  {
    $group: {
  _id: "$assignedMembers", // This is actually TeamMemberId now
      count: { $sum: 1 },
    },
  },
  {
    $lookup: {
  from: "teammembers",
  localField: "_id",
  foreignField: "_id",
  as: "teamMember",
    },
  },
  { $unwind: "$teamMember" },
  {
    $lookup: {
      from: "societymembers",
      localField: "teamMember.societyMemberId",
      foreignField: "_id",
      as: "societyMember"
    }
  },
  { $unwind: "$societyMember" },
  {
    $lookup: {
      from: "users",
      localField: "societyMember.userId",
      foreignField: "_id",
      as: "user"
    }
  },
  { $unwind: "$user" },
  {
    $project: {
      _id: 0,
  userId: "$user._id",
  name: "$user.name",
  count: 1,
    },
  },
]);


res.status(200).json({
  success: true,
  tasksCompletedPerMember,
});

  } catch (error) {
    console.error("Error fetching tasks completed per member:", error);
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
};

exports.getPendingTasksPerMember = async (req, res) => {
  try {
    const result = await TeamTask.aggregate([
      {
        $match: {
          status: "pending" // Only pending tasks
        }
      },
      {
        $unwind: "$assignedMembers"
      },
      {
        $group: {
          _id: "$assignedMembers",
          pendingTasksCount: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: "teammembers",
          localField: "_id",
          foreignField: "_id",
          as: "teamMember"
        }
      },
      { $unwind: "$teamMember" },
      {
        $lookup: {
          from: "societymembers",
          localField: "teamMember.societyMemberId",
          foreignField: "_id",
          as: "societyMember"
        }
      },
      { $unwind: "$societyMember" },
      {
        $lookup: {
          from: "users",
          localField: "societyMember.userId",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },
      {
        $project: {
          _id: 0,
          userId: "$user._id",
          userName: "$user.name",
          pendingTasksCount: 1
        }
      }
    ]);

    res.status(200).json({
      success: true,
      pendingTasksPerMember: result
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Server Error"
    });
  }
};

exports.getUserTasksPerSociety = async (req, res, next) => {
  try {
    const userId = req.user._id; 

    // Step 1: Get societies the user is a member of
  const memberships = await SocietyMember.find({ userId }).populate("societyId");

    // Step 2: For each society, count user's completed tasks
    const results = [];

    for (const membership of memberships) {
      const society = membership.societyId;

      // Step 2a: Find all teams in this society
      const teamsInSociety = await Team.find({ societyId: society._id });

      const teamIds = teamsInSociety.map(team => team._id);

      // Step 2b: Count tasks assigned to the user that are completed and belong to teams in this society
      // Find TeamMember for this user in these teams
      const societyMemberId = membership._id;
      const teamMembers = await TeamMember.find({ teamId: { $in: teamIds }, societyMemberId });
      const teamMemberIds = teamMembers.map(tm => tm._id);
      const completedTasksCount = await TeamTask.countDocuments({
        teamId: { $in: teamIds },
        assignedMembers: { $in: teamMemberIds },
        status: "completed",
      });

      results.push({
        societyId: society._id,
        societyName: society.Societyname,
        completedTasks: completedTasksCount,
      });
    }

    res.status(200).json({
      success: true,
      userId,
      societies: results,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};
