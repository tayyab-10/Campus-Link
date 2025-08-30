// Import necessary modules
const Society = require("../Model/SocietyModel");
const SocietyMember = require("../Model/SocietyMember");
const User = require("../Model/userModel")
// CREATE a new Society
exports.createSociety = async (req, res) => {

  try {
    const { PresidentName,Societyname, email, description, social_links,university} = req.body;
    const parsedSocialLinks = JSON.parse(social_links);
    const foundSociety = await Society.findOne({ email });
    if (foundSociety) {
      return res
        .status(400)
        .json({ message: "Society with this email already exists" });
    }
    const newSociety = new Society({
      PresidentName,
      Societyname,
      email,
      description,
      picture: req?.filesUploaded?.[0]?.url,
      social_links: parsedSocialLinks,
      university,
    });

    await newSociety.save();
    res
      .status(201)
      .json({ message: "Society created successfully", newSociety });
  } catch (error) {
    res.status(500).json({ message: "Error creating society", error });
  }
};

// GET Society by ID (fetch society data)
// GET Society by ID (fetch society data)
exports.getSocietyById = async (req, res) => {
  try {
    const { societyId } = req.params;

    const society = await Society.findById(societyId).exec();

    if (!society) {
      return res.status(404).json({ message: "Society not found" });
    }
    const societyWithSafeLinks = {
      ...society.toObject(),
      social_links: society.social_links || [],
    };

    res.status(200).json(societyWithSafeLinks);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching society",
      error: error.message,
    });
  }
};



//get Society by form iD
exports.getSocietyByformId = async (req, res) => {
  const { formId } = req.params;
  const society = await Society.findOne({ formId })
    .populate("PresidentName") // if the founder is linked to a user
    .populate("social_links") // if social media links are in a separate model
    .exec();

  if (!society) {
    return res.status(404).json({ message: "Society not found" });
  }

  res.status(200).json(society);
  // } catch (error) {
  //   res.status(500).json({ message: "Error fetching society", error });
  // }
};

// Controller to fetch the society ID by user ID
exports.getSocietyByUserId = async (req, res) => {
  const { userId } = req.params;

  try {
    // Find the society member entry by userId
    const societyMember = await SocietyMember.findOne({ userId }).select('societyId');

    if (!societyMember) {
      return res.status(404).json({ error: 'No society found for this user ID' });
    }

    // Return the societyId
    res.status(200).json({ success: true, societyId: societyMember.societyId });
  } catch (error) {
    res.status(500).json({ error: 'Server error: ' + error.message });
  }
};
// UPDATE Society Information
exports.updateSociety = async (req, res) => {
  try {
    const { societyId } = req.params;
    let updates = { ...req.body };
    console.log('Incoming updates:', updates);

  const socialLinks = [];
Object.keys(updates).forEach(key => {
  const match = key.match(/^social_links\[(\d+)\]\[(name|url)\]$/);
  if (match) {
    const idx = parseInt(match[1], 10);
    const field = match[2];
    socialLinks[idx] = socialLinks[idx] || {};
    socialLinks[idx][field] = updates[key];
    // Remove the flat key from updates
    delete updates[key];
  }
});
if (socialLinks.length > 0) {
  updates.social_links = socialLinks.filter(link => link.name && link.url);
}

console.log('Parsed social_links:', updates.social_links);

    if (req.filesUploaded && req.filesUploaded.picture) {
      updates.picture = req.filesUploaded.picture; 
    }

    const updatedSociety = await Society.findByIdAndUpdate(societyId, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedSociety) {
      return res.status(404).json({ message: "Society not found" });
    }

    res.status(200).json({
      message: "Society updated successfully",
      updatedSociety,
    });
  } catch (error) {
    res.status(500).json({ message: "Error updating society", error });
  }
};




// DELETE Society
exports.deleteSociety = async (req, res) => {
  try {
    const societyId = req.params.id;

    const society = await Society.findByIdAndDelete(societyId);

    if (!society) {
      return res.status(404).json({ message: "Society not found" });
    }

    res.status(200).json({ message: "Society deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting society", error });
  }
};

exports.getAllSocieties = async (req, res) => {
  try {
    const { universityName } = req.body;

    // Find all societies for the university OR those without a university field
    const societies = await Society.find({
      $or: [
        { university: { $regex: `^${universityName}$`, $options: "i" } },
        { university: { $exists: false } },
        { university: null }
      ]
    });

    if (!societies.length) {
      return res.status(404).json({
        success: false,
        message: "No societies found for the given university",
      });
    }

    // Attach president details from User model
    const societiesWithPresident = await Promise.all(
      societies.map(async (society) => {
        // Try to find a user with the same name as PresidentName
        const president = await User.findOne({ name: society.PresidentName });
        return {
          ...society.toObject(),
          presidentDetails: president || null,
        };
      })
    );

    res.status(200).json({
      success: true,
      societies: societiesWithPresident,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching societies",
      error: error.message,
    });
  }
};

//Get all societies for the superuser
exports.getAllSocietiesAdmin = async (req, res) => {
  try {
  
    const societies = await Society.find();

    if (!societies.length) {
      return res.status(404).json({
        success: false,
        message: "There are not Societies present in the Database",
      });
    }

    res.status(200).json({
      success: true,
      societies,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching societies",
      error: error.message,
    });
  }
};

// ADD a new member to society and save form response
exports.addMemberToSociety = async (req, res) => {
  try {
    const { societyId, userId,teamId} = req.params;
    const { role,status} = req.body;

    const existingMember = await SocietyMember.findOne({
      societyId,
      userId,
    });

    if (existingMember) {
      return res.status(200).json({
        message: "User is already a member of this society",
        member: existingMember,
      });
    }
    const newMember = new SocietyMember({
      societyId,
      userId,
      teamId,
      role,
      status,
      dateOfJoining: Date.now(),
    });
     const updatedUser = await User.findByIdAndUpdate(
      userId,
      { role },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    await newMember.save();
    res.status(201).json({
      message: "Member added to society successfully and form response saved",
      newMember,
    });
  } catch (error) {
    res.status(500).json({ message: "Error adding member to society", error });
  }
};

// GET members of a society
exports.getMembersOfSociety = async (req, res) => {
  try {
    const { societyId } = req.params;
    const { role } = req.body;
    let members;
    if (!societyId) {
      return res.status(400).json({ message: "Society ID is required" });
    }
    if (role) {
      members = await SocietyMember.find({ societyId, role })
        .populate("userId")
        .populate("teamId")
        .exec();
    } else {
      members = await SocietyMember.find({ societyId })
        .populate("userId") // Populate the user details
        .populate("teamId")
        .exec();
    }

    if (!members || members.length === 0) {
      return res
        .status(404)
        .json({ message: "No members found for this society" });
    }

    res.status(200).json({
      message: "Members fetched successfully",
      members,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching members", error });
  }
};

// REMOVE a member from society
exports.removeMemberFromSociety = async (req, res) => {
  try {
   
    const { societyId, userId } = req.params;

    const member = await SocietyMember.findOneAndDelete({
      societyId,
      userId, 
    });

    if (!member) {
      return res.status(404).json({ message: "Member not found" });
    }

    res.status(200).json({
      message: "Member removed from society successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error removing member",
      error,
    });
  }
};


// GET socties of a user
exports.getSocietiesOfUser = async (req, res) => {
  try {
    const userId = req.params.userId;
    const societies = await SocietyMember.find({ userId })
      .populate("societyId") // Populate the society details
      .populate("teamId")
      .exec();

    if (!societies || societies.length === 0) {
      return res
        .status(404)
        .json({ message: "No societies found for this user" });
    }

    res.status(200).json({
      message: "Societies fetched successfully",
      societies,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching societies", error });
  }
};

exports.acceptInterview = async (req, res) => {
  const { userId } = req.params;

  const member = await SocietyMember.findOne({ userId });
  if (!member || member.status !== "interview") {
    return res.status(400).json({ success: false, message: "No interview scheduled." });
  }

  member.interview.accepted = true;
  member.status = "pending"; // Ready for lead to approve after interview
  await member.save();

  res.status(200).json({ success: true, message: "Interview accepted." });
};

exports.approveMember = async (req, res) => {
  const { societyId, userId } = req.params;
  const member = await SocietyMember.findOne({ societyId, userId });

  if (!member || !member.interview.accepted) {
    return res.status(403).json({ success: false, message: "Interview not accepted yet." });
  }

  member.status = "approved";
  member.dateOfJoining = new Date();
  await member.save();

  res.status(200).json({ success: true, message: "Member approved and added to society." });
};

exports.rejectUser = async (req, res) => {
  const { societyId, userId } = req.params;
  await SocietyMember.deleteOne({ societyId, userId });
  res.status(200).json({ success: true, message: "Application rejected." });
};


