const Team = require("../Model/TeamModel");
const TeamMember = require("../Model/TeamMember");
const catchAsyncErrors = require("../Middleware/catchAsyncErrors");
const ErrorHandler = require("../utiles/Errorhandler");
const TeamTask = require("../Model/TeamTask");

// Create a new team

exports.createTeam = catchAsyncErrors(async (req, res, next) => {
  const { societyId } = req.params;
  if (!societyId)
    return next(new ErrorHandler("Please provide society Id", 400));
  const data = {
    ...req.body,
    picture: req?.filesUploaded?.[0]?.url,
    societyId,
  };
  const team = await Team.create(data);
  res.status(201).json({
    success: true,
    team,
    message: "Team created successfully",
  });
});

// Update a team

exports.updateTeam = catchAsyncErrors(async (req, res, next) => {
  const { teamId } = req.params;
  if (!teamId) return next(new ErrorHandler("Please provide team Id", 400));
  const data = { ...req.body, picture: req?.filesUploaded?.[0]?.url };
  let team = await Team.findByIdAndUpdate(teamId, data, { new: true });
  if (!team) return next(new ErrorHandler("Team not found", 404));
  res.status(200).json({
    success: true,
    team,
    message: "Team updated successfully",
  });
});

// Get all teams by society Id

exports.getAllTeams = catchAsyncErrors(async (req, res, next) => {
  const { societyId } = req.params;
  if (!societyId)
    return next(new ErrorHandler("Please provide society Id", 400));
  const teams = await Team.find({ societyId });
  res.status(200).json({
    success: true,
    teams,
    message: "Teams fetched successfully",
  });
});

// Get Team By Id

exports.getTeamById = catchAsyncErrors(async (req, res, next) => {
  const { teamId } = req.params;
  if (!teamId) return next(new ErrorHandler("Please provide team Id", 400));
  const team = await Team.findById(teamId);
  if (!team) return next(new ErrorHandler("Team not found", 404));
  res.status(200).json({
    success: true,
    team,
    message: "Team fetched successfully",
  });
});

// Delete a team

exports.deleteTeam = catchAsyncErrors(async (req, res, next) => {
  const { teamId } = req.params;
  const team = await Team.findByIdAndDelete(teamId);
  if (!team) {
    return next(new ErrorHandler("Team not found", 404));
  }
  res.status(200).json({
    success: true,
    message: "Team deleted successfully",
  });
});

// Create a new team member
exports.createTeamMember = catchAsyncErrors(async (req, res, next) => {
  const { teamId, userId } = req.params;
  const {role}=req.body;
  const existingTeamMember = await TeamMember.findOne({
    teamId,
    userId,
  });

  if (existingTeamMember) {
    return res.status(200).json({
      message: "User is already a member of this team",
      member: existingTeamMember,
    });
  }
  if (!teamId || !userId) {
    return next(new ErrorHandler("Please provide team Id and member Id", 400));
  }

  const data = { teamId, userId,role};

  // Create a new team member
  const teamMember = await TeamMember.create(data);

  // Send success response
  res.status(201).json({
    success: true,
    teamMember,
    message: "Team Member created successfully",
  });
});


// Get all team members by team Id

exports.getAllTeamMembers = catchAsyncErrors(async (req, res, next) => {
  const { teamId } = req.params;
  const { role } = req.body;
  if (!teamId) return next(new ErrorHandler("Please provide team Id", 400));
  let team;
  if (role) team = await TeamMember.find({ teamId, role }).populate("userId");
  else team = await TeamMember.find({ teamId }).populate("userId");

  if (!team) return next(new ErrorHandler("Team not found", 404));
  res.status(200).json({
    success: true,
    team,
    message: "Team Members fetched successfully",
  });
});

// Delete a team member

exports.deleteTeamMember = catchAsyncErrors(async (req, res, next) => {
  const { teamId, memberId } = req.params;
  const teamMember = await TeamMember.findOneAndDelete({
    teamId,
    userId: memberId,
  });
  if (!teamMember) return next(new ErrorHandler("Team Member not found", 404));
  res.status(200).json({
    success: true,
    message: "Team Member deleted successfully",
  });
});

exports.getUserConnectedTeams = catchAsyncErrors(async (req, res, next) => {
  const { userId } = req.params;

  if (!userId) return next(new ErrorHandler("Please provide user ID", 400));

  const teamMemberships = await TeamMember.find({ userId }).populate("teamId");

  if (!teamMemberships || teamMemberships.length === 0) {
    return res.status(200).json({
      success: true,
      data: [],
      message: "No connected teams found for this user",
    });
  }

  const connectedTeams = teamMemberships.map((membership) => membership.teamId);

  res.status(200).json({
    success: true,
    data: connectedTeams,
    message: "User connected teams fetched successfully",
  });
});
