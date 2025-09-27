// Add member to society by email (president action)
// Import necessary modules
const Society = require("../Model/SocietyModel");
const SocietyMember = require("../Model/SocietyMember");
const User = require("../Model/userModel")
const sendEmail = require("../utiles/email");
const TeamMember = require("../Model/TeamMember");



 const BASE_URL =
      process.env.NODE_ENV === "development"
        ? process.env.REACT_APP_LOCAL_CLIENT_URL
        : process.env.REACT_APP_PROD_CLIENT_URL;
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

// ADD a new member to society
exports.addMemberToSociety = async (req, res) => {
  try {
    const { societyId, userId } = req.params;
    const { teamId } = req.query; // Get teamId from query parameter
    const { role, status } = req.body;

    // Validate required parameters
    if (!societyId || !userId) {
      return res.status(400).json({ 
        success: false,
        message: "Society ID and User ID are required" 
      });
    }

    if (!role || !status) {
      return res.status(400).json({ 
        success: false,
        message: "Role and status are required in request body" 
      });
    }

    // Check if user is already a member of this society
    const existingMember = await SocietyMember.findOne({
      societyId,
      userId,
    });

    if (existingMember) {
      return res.status(200).json({
        success: true,
        message: "User is already a member of this society",
        member: existingMember,
      });
    }

    // Create member data object
    const memberData = {
      societyId,
      userId,
      role,
      status,
      dateOfJoining: Date.now(),
    };

    // Only add teamId if it's provided and not empty
    if (teamId && teamId.trim() !== "" && teamId !== "null" && teamId !== "undefined") {
      memberData.teamId = teamId;
    }

    const newMember = new SocietyMember(memberData);

    // Update user's role
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { role },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ 
        success: false,
        message: "User not found" 
      });
    }

    await newMember.save();
    
    res.status(201).json({
      success: true,
      message: "Member added to society successfully",
      member: newMember,
    });
  } catch (error) {
  
    res.status(500).json({ 
      success: false,
      message: "Error adding member to society", 
      error: error.message 
    });
  }
};

exports.addMemberByEmail = async (req, res) => {
  try {
    const { societyId } = req.body;
    const { members } = req.body; // This should contain the members array

    console.log("Received request:", { societyId, members }); // Debug log

    if (!societyId || !members || !Array.isArray(members)) {
      return res.status(400).json({ 
        success: false, 
        message: "Society ID and members array are required." 
      });
    }

    // Validate society exists
    const society = await Society.findById(societyId);
    if (!society) {
      return res.status(404).json({ 
        success: false, 
        message: "Society not found." 
      });
    }

    const results = {
      added: [],
      invited: [],
      alreadyMembers: [],
      invalidEmails: []
    };

    // Process each member in the array
    for (const memberData of members) {
      const { email, role = 'member' } = memberData;

      console.log("Processing member:", { email, role }); // Debug log

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email)) {
        results.invalidEmails.push({ email, error: 'Invalid email format' });
        continue;
      }

      try {
        // Find user by email
        const user = await User.findOne({ email });
        
        if (user) {
          // Check if already a member
          const existingMember = await SocietyMember.findOne({ 
            societyId, 
            userId: user._id 
          });
          
          if (existingMember) {
            results.alreadyMembers.push({ 
              email, 
              name: user.name,
              role: existingMember.role 
            });
            continue;
          }

          // Add as member
          const newMember = new SocietyMember({
            societyId,
            userId: user._id,
            role: role,
            status: "active",
            dateOfJoining: new Date(),
          });

          await newMember.save();

          // Send welcome email to existing user
          await sendEmail({
            email: user.email,
            subject: `🎉 Welcome to ${society.name} on CampusLink!`,
            html: `
              <!DOCTYPE html>
              <html lang="en">
              <head>
                  <meta charset="UTF-8">
                  <meta name="viewport" content="width=device-width, initial-scale=1.0">
                  <title>Society Membership</title>
              </head>
              <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; background-color: #f7f9fc;">
                  <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
                      <!-- Header -->
                      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center;">
                          <h1 style="color: white; margin: 0; font-size: 28px;">CampusLink</h1>
                          <p style="color: rgba(255,255,255,0.8); margin: 10px 0 0; font-size: 16px;">Connecting Campus Communities</p>
                      </div>
                      
                      <!-- Main Content -->
                      <div style="padding: 30px;">
                          <div style="text-align: center; margin-bottom: 25px;">
                              <h2 style="color: #667eea; margin-bottom: 10px; font-size: 24px;">Welcome to the Team!</h2>
                              <div style="background-color: #f0f7ff; padding: 15px; border-radius: 8px; border-left: 4px solid #667eea;">
                                  <p style="margin: 0; font-weight: bold; color: #667eea;">${society.name}</p>
                                  <p style="margin: 5px 0 0; color: #5a6fd8;">${role} Role</p>
                              </div>
                          </div>
                          
                          <p>Dear <strong>${user.name}</strong>,</p>
                          
                          <p>We're thrilled to welcome you to <strong>${society.name}</strong> on CampusLink! You've been added as a <strong>${role}</strong> and can now participate in all society activities.</p>
                          
                          <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
                              <h3 style="color: #667eea; margin-top: 0;">What You Can Do Now:</h3>
                              <ul style="margin-bottom: 0;">
                                  <li>Access society events and announcements</li>
                                  <li>Participate in team discussions and chats</li>
                                  <li>Collaborate on projects and tasks</li>
                                  <li>Connect with fellow society members</li>
                                  <li>Stay updated with society activities</li>
                              </ul>
                          </div>
                          
                          <div style="text-align: center; margin: 30px 0;">
                              <p style="margin-bottom: 15px; font-weight: bold;">Ready to explore your new society?</p>
                              <a href="${BASE_URL}/society/${societyId}" target="_blank"
                                 style="display: inline-block; padding: 14px 35px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                                 color: white; text-decoration: none; border-radius: 50px; font-weight: bold; font-size: 16px; 
                                 box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);">
                                 Visit Society Dashboard
                              </a>
                          </div>
                          
                          <div style="background-color: #fff8e6; padding: 15px; border-radius: 8px; border-left: 4px solid #ffc107; margin: 25px 0;">
                              <p style="margin: 0; color: #856404;"><strong>Tip:</strong> Complete your profile to help other members get to know you better!</p>
                          </div>
                          
                          <p>If the button doesn't work, copy and paste this URL into your browser:</p>
                          <p style="word-break: break-all; background-color: #f5f5f5; padding: 12px; border-radius: 4px;">
                              <a href="${BASE_URL}/society/${societyId}" style="color: #667eea;">${BASE_URL}/society/${societyId}</a>
                          </p>
                          
                          <hr style="border: none; border-top: 1px solid #eaeaea; margin: 30px 0;">
                          
                          <p>We're excited to have you on board and look forward to your contributions!</p>
                          
                          <p>Best regards,<br>
                          <strong>${society.name} Leadership Team</strong><br>
                          <a href="mailto:${society.contactEmail || 'support@campuslink.com'}" style="color: #667eea;">${society.contactEmail || 'support@campuslink.com'}</a></p>
                          
                          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eaeaea; text-align: center;">
                              <p style="font-size: 14px; color: #666;">This notification was sent via CampusLink — the platform for campus organizations and communities.</p>
                              <p style="font-size: 12px; color: #999;">© ${new Date().getFullYear()} CampusLink. All rights reserved.</p>
                          </div>
                      </div>
                  </div>
              </body>
              </html>
            `,
          });

          results.added.push({ 
            email, 
            name: user.name, 
            role,
            userId: user._id 
          });

        } else {
          // User not found, create pending invitation
          const pendingMember = new SocietyMember({
            societyId,
            email: email,
            role: role,
            status: "pending",
            invitationSentAt: new Date(),
          });
          
          await pendingMember.save();

          // Send invitation email to new user
          await sendEmail({
            email,
            subject: `🌟 Invitation to Join ${society.name} on CampusLink`,
            html: `
              <!DOCTYPE html>
              <html lang="en">
              <head>
                  <meta charset="UTF-8">
                  <meta name="viewport" content="width=device-width, initial-scale=1.0">
                  <title>Society Invitation</title>
              </head>
              <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; background-color: #f7f9fc;">
                  <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
                      <!-- Header -->
                      <div style="background: linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%); padding: 30px; text-align: center;">
                          <h1 style="color: white; margin: 0; font-size: 28px;">CampusLink</h1>
                          <p style="color: rgba(255,255,255,0.8); margin: 10px 0 0; font-size: 16px;">Connecting Campus Communities</p>
                      </div>
                      
                      <!-- Main Content -->
                      <div style="padding: 30px;">
                          <div style="text-align: center; margin-bottom: 25px;">
                              <h2 style="color: #ff6b6b; margin-bottom: 10px; font-size: 24px;">You're Invited!</h2>
                              <div style="background-color: #fff0f0; padding: 15px; border-radius: 8px; border-left: 4px solid #ff6b6b;">
                                  <p style="margin: 0; font-weight: bold; color: #ff6b6b;">${society.name}</p>
                                  <p style="margin: 5px 0 0; color: #cc5252;">Exclusive Society Invitation</p>
                              </div>
                          </div>
                          
                          <p>Hello!</p>
                          
                          <p>You've been invited to join <strong>${society.name}</strong> on CampusLink — the premier platform for campus organizations and communities.</p>
                          
                          <p>The society leadership has specifically invited you to become a member and participate in their activities, events, and collaborations.</p>
                          
                          <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
                              <h3 style="color: #ff6b6b; margin-top: 0;">Why Join CampusLink?</h3>
                              <ul style="margin-bottom: 0;">
                                  <li>Connect with your campus community</li>
                                  <li>Participate in exciting events and activities</li>
                                  <li>Collaborate on projects with like-minded students</li>
                                  <li>Build your campus network and skills</li>
                                  <li>Access exclusive society content and updates</li>
                              </ul>
                          </div>
                          
                          <div style="text-align: center; margin: 30px 0;">
                              <p style="margin-bottom: 15px; font-weight: bold;">Ready to join the community?</p>
                              <a href="${BASE_URL}/register" target="_blank"
                                 style="display: inline-block; padding: 14px 35px; background: linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%); 
                                 color: white; text-decoration: none; border-radius: 50px; font-weight: bold; font-size: 16px; 
                                 box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3);">
                                 Create Your Account
                              </a>
                          </div>
                          
                          <div style="background-color: #fff8e6; padding: 15px; border-radius: 8px; border-left: 4px solid #ffc107; margin: 25px 0;">
                              <p style="margin: 0; color: #856404;"><strong>Note:</strong> This invitation is specifically for you. Use this email address to register and automatically join ${society.name}.</p>
                          </div>
                          
                          <p>If the button doesn't work, copy and paste this URL into your browser:</p>
                          <p style="word-break: break-all; background-color: #f5f5f5; padding: 12px; border-radius: 4px;">
                              <a href="${BASE_URL}/register" style="color: #ff6b6b;">${BASE_URL}/register</a>
                          </p>
                          
                          <hr style="border: none; border-top: 1px solid #eaeaea; margin: 30px 0;">
                          
                          <p>We can't wait to welcome you to our campus community!</p>
                          
                          <p>Best regards,<br>
                          <strong>The CampusLink Team</strong><br>
                          <a href="mailto:support@campuslink.com" style="color: #ff6b6b;">support@campuslink.com</a></p>
                          
                          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eaeaea; text-align: center;">
                              <p style="font-size: 14px; color: #666;">This invitation was sent via CampusLink — the platform for campus organizations and communities.</p>
                              <p style="font-size: 12px; color: #999;">© ${new Date().getFullYear()} CampusLink. All rights reserved.</p>
                          </div>
                      </div>
                  </div>
              </body>
              </html>
            `,
          });

          results.invited.push({ email, role });
        }
      } catch (error) {
        console.error(`Error processing member ${email}:`, error);
        results.invalidEmails.push({ 
          email, 
          error: 'Processing failed' 
        });
      }
    }

    res.status(200).json({
      success: true,
      message: "Bulk member operation completed",
      results: {
        totalProcessed: members.length,
        ...results
      }
    });

  } catch (error) {
    console.error("Error in addBulkMembers:", error);
    res.status(500).json({ 
      success: false, 
      message: "Error processing bulk members", 
      error: error.message 
    });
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


