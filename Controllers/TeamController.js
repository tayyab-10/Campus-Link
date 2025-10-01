const Team = require("../Model/TeamModel");
const TeamMember = require("../Model/TeamMember");
const catchAsyncErrors = require("../Middleware/catchAsyncErrors");
const ErrorHandler = require("../utiles/Errorhandler");
const TeamTask = require("../Model/TeamTask");
const SocietyMember = require("../Model/SocietyMember");
const mongoose=require("mongoose");
const withTransaction = require("../utiles/withTransaction");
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
  let data = { ...req.body };

  // Parse stringified fields if present
  ["achievements", "tags", "socialLinks", "meetingSchedule"].forEach(field => {
    if (typeof data[field] === "string") {
      try {
        data[field] = JSON.parse(data[field]);
      } catch (e) {
        return next(new ErrorHandler(`Invalid ${field} format`, 400));
      }
    }
  });

  // Handle picture upload (if using a file upload middleware)
  if (req?.filesUploaded?.picture?.url) {
    data.picture = req.filesUploaded.picture.url;
  }

  // Ensure societyId is a string or ObjectId
  if (data.societyId && typeof data.societyId === "object" && data.societyId._id) {
    data.societyId = data.societyId._id;
  }

  let team = await Team.findOneAndUpdate({ _id: teamId }, data, { new: true });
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
  const team = await Team.findById(teamId).populate("societyId");
  if (!team) return next(new ErrorHandler("Team not found", 404));
  res.status(200).json({
    success: true,
    team,
    message: "Team fetched successfully",
  });
});

// Delete a team

exports.deleteTeam = catchAsyncErrors(async (req, res, next) => {
  await withTransaction(async (session) => {
    const { teamId } = req.params;
    const team = await Team.findByIdAndDelete(teamId).session(session);
    if (!team) {
      return next(new ErrorHandler("Team not found", 404));
    }
  res.status(200).json({
    success: true,
    message: "Team deleted successfully",
  });
});
});

// Create a new team member
exports.createTeamMember = catchAsyncErrors(async (req, res, next) => {
  const { teamId, userId } = req.params;
  const { role } = req.body;

  // Find the SocietyMember record for this user and the team’s society
  const team = await Team.findById(teamId);
  if (!team) {
    return next(new ErrorHandler("Team not found", 404));
  }
  const societyMember = await SocietyMember.findOne({ userId, societyId: team.societyId });
  if (!societyMember) {
    return next(new ErrorHandler("User is not a member of this society", 404));
  }

  const existingTeamMember = await TeamMember.findOne({
    teamId,
    societyMemberId: societyMember._id,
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

  const data = { teamId, societyMemberId: societyMember._id, role };

  // Create a new team member
  const teamMember = await TeamMember.create(data);

  // Send success response
  res.status(201).json({
    success: true,
    teamMember,
    message: "Team Member created successfully",
  });
});

exports.getMembersOfTeamById = catchAsyncErrors(async (req, res, next) => {
  const { teamId } = req.params;
  if (!teamId) return next(new ErrorHandler("Please provide team Id", 400));

  // Find all members of the team
  const teamMembers = await TeamMember.find({ teamId })
    .populate({
      path: "societyMemberId",
      populate: { path: "userId", select: "name email avatar university" }
    });

  // Format response to include user details
  const formattedMembers = teamMembers.map(member => ({
    _id: member._id,
    role: member.role,
    teamId: member.teamId,
    user: member.societyMemberId?.userId ? {
      _id: member.societyMemberId.userId._id,
      name: member.societyMemberId.userId.name,
      email: member.societyMemberId.userId.email,
      avatar: member.societyMemberId.userId.avatar || null,
      university: member.societyMemberId.userId.university || null,
    } : null,
  }));

  res.status(200).json({
    success: true,
    teamMembers: formattedMembers,
    message: "Team members fetched successfully",
  });
});

// Get all team members by team Id

exports.getMembersOfTeam = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const { societyId } = req.body;

    if (!societyId) {
      return res.status(400).json({
        success: false,
        message: "Society ID is required in the request body",
      });
    }

    // Step 1: Get all teams in the society
    const teams = await Team.find({ societyId });
    if (!teams || teams.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No teams found for this society",
      });
    }

    const teamIds = teams.map((team) => team._id);

    // Step 2: Get the user's SocietyMember record for this society
    const societyMember = await SocietyMember.findOne({ userId, societyId });
    if (!societyMember) {
      return res.status(403).json({
        success: false,
        message: "User is not a member of this society",
      });
    }


    // Step 3: Get all the teams this society member is part of within the society
    const userMemberships = await TeamMember.find({
      societyMemberId: societyMember._id,
      teamId: { $in: teamIds },
    });

    if (!userMemberships || userMemberships.length === 0) {
      return res.status(403).json({
        success: false,
        message: "User is not part of any team in this society",
      });
    }

    // Step 4: Check if the user is a lead in any of the teams
    const leadTeam = userMemberships.find((membership) => membership.role === "lead");

    let teamMembers = [];

    if (leadTeam) {
      // Case 1: User is a lead — get members of *only* that team
      teamMembers = await TeamMember.find({ teamId: leadTeam.teamId })
        .populate({
          path: "societyMemberId",
          populate: { path: "userId", select: "name email avatar university" }
        })
        .populate("teamId");
    } else {
      // Case 2: User is not a lead — get members from all teams they are part of
      const userTeamIds = userMemberships.map((m) => m.teamId);

      teamMembers = await TeamMember.find({ teamId: { $in: userTeamIds } })
        .populate({
          path: "societyMemberId",
          populate: { path: "userId", select: "name email avatar university" }
        })
        .populate("teamId");
    }

    // Debug: Log raw teamMembers array to inspect population
    console.log("Raw teamMembers:", JSON.stringify(teamMembers, null, 2));

    // Step 5: Format the response
    const members = teamMembers.map((member) => {
      const userObj = member.societyMemberId?.userId;
      return {
        _id: member._id,
        role: member.role,
        team: {
          _id: member.teamId?._id,
          name: member.teamId?.name,
        },
        user: userObj ? {
          _id: userObj._id,
          name: userObj.name,
          email: userObj.email,
          avatar: userObj.avatar?.url || null,
          university: userObj.university || null,
        } : null,
      };
    });

    res.status(200).json({ success: true, members, leadTeam: leadTeam ? leadTeam.teamId : null });
  } catch (error) {
    console.error("Error in getMembersOfTeam:", error.message);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
};



// Delete a team member

exports.deleteTeamMember = catchAsyncErrors(async (req, res, next) => {
  const { teamId, memberId } = req.params;
  const teamMember = await TeamMember.findOneAndDelete({
    teamId,
    societyMemberId: memberId,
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

  // Find all SocietyMember records for this user
  const societyMembers = await SocietyMember.find({ userId });
  const societyMemberIds = societyMembers.map(m => m._id);

  // Populate teamId and also populate societyId inside teamId
  const teamMemberships = await TeamMember.find({ societyMemberId: { $in: societyMemberIds } })
    .populate({
      path: "teamId",
      populate: { path: "societyId" }
    });

  if (!teamMemberships || teamMemberships.length === 0) {
    return res.status(200).json({
      success: true,
      data: [],
      message: "No connected teams found for this user",
    });
  }

  // Each connected team will now have teamId.societyId populated
  const connectedTeams = teamMemberships.map((membership) => membership.teamId);

  res.status(200).json({
    success: true,
    data: connectedTeams,
    message: "User connected teams fetched successfully",
  });
});


exports.getTotalTeamMembersForAllTeams = async (req, res) => {
  try {
    const userId = req.user._id;

    // Find all SocietyMember records for this user
    const societyMembers = await SocietyMember.find({ userId });
    const societyMemberIds = societyMembers.map(m => m._id);

    const userTeamMemberships = await TeamMember.find({ societyMemberId: { $in: societyMemberIds } });

    if (userTeamMemberships.length === 0) {
      return res.status(404).json({ success: false, message: "User is not part of any team." });
    }

    const teamCounts = await Promise.all(
      userTeamMemberships.map(async (membership) => {
        const teamId = membership.teamId;

        const totalMembers = await TeamMember.countDocuments({ teamId });

        const team = await Team.findById(teamId);

        return {
          teamId,
          teamName: team?.name || "Unnamed Team",
          totalMembers,
        };
      })
    );

    res.status(200).json({ success: true, teams: teamCounts });
  } catch (error) {
    console.error("Error fetching team member counts:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};