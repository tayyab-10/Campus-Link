const catchAsyncErrors = require("../Middleware/catchAsyncErrors");
const ErrorHandler = require("../utiles/Errorhandler");
const Member=require("../Model/SocietyMember")
const User = require("../Model/userModel")
const Society = require("../Model/SocietyModel")
const sendEmail = require("../utiles/email")
const Team = require("../Model/TeamModel")

exports.updateSocietyMember=catchAsyncErrors(async(req,res,next)=>{
        const { memberId } = req.params;
        const { role,status } = req.body;
        
        // Update the member's role in the database
        const updatedMember = await Member.findByIdAndUpdate(
          memberId,
          { role,status},
          { new: true }
        );
    
        if (!updatedMember) {
          return res.status(404).json({ message: 'Member not found' });
        }

        res.status(200).json({ success: true, member: updatedMember });  
})

exports.updateSocietyMemberByUserId = catchAsyncErrors(async (req, res, next) => {
  const { societyId, userId } = req.params;
  const { role, status } = req.body;
  
  // Find member by societyId and userId
  const updateData = {};
  if (role) updateData.role = role;
  if (status) updateData.status = status;
  updateData['interview.accepted'] = true;

  const updatedMember = await Member.findOneAndUpdate(
    { societyId, userId },
    { $set: updateData },
    { new: true, runValidators: true }
  );

  if (!updatedMember) {
    return res.status(404).json({ 
      success: false, 
      message: 'Member not found' 
    });
  }

  res.status(200).json({ 
    success: true, 
    message: 'Member updated successfully',
    member: updatedMember 
  });  
});

exports.GetLeadsoftheSociety = catchAsyncErrors(async (req, res, next) => {
    const { societyId } = req.params;
    const { role } = req.body;

    // Find leads with the specified role and societyId
    const leads = await Member.find({ role, societyId });

    if (!leads || leads.length === 0) {
        return res.status(404).json({ message: 'Please appoint some leads for the Society' });
    }

    res.status(200).json({ success: true, leads });
});

exports.GetMembersofSocietybyId = catchAsyncErrors(async (req, res, next) => {
    const { societyId } = req.params;

    const members = await Member.find({societyId });

    if (!members || members.length === 0) {
        return res.status(404).json({ message: 'There are no Members in this Society' });
    }

    res.status(200).json({ success: true, members });
});

exports.updateLeadWithTeamId = catchAsyncErrors(async (req, res, next) => {
  const { memberId } = req.params; 
  const { teamId } = req.body;
 
  const updatedMember = await Member.findByIdAndUpdate(
    memberId,
    { teamId },
    { new: true } 
  );

  if (!updatedMember) {
    return res.status(404).json({ message: 'Member not found' });
  }

  res.status(200).json({ success: true, member: updatedMember });
});

exports.getUserStatusInSociety = catchAsyncErrors(async (req, res, next) => {
  const { userId, societyId } = req.body;

  const member = await Member.findOne({ userId, societyId }).lean(); // use lean to get plain object

  if (!member) {
    return res.status(404).json({ message: 'User is not a member of this society' });
  }

  // Only return status if it exists as an own property
  const status = Object.prototype.hasOwnProperty.call(member, 'status') ? member.status : null;

  res.status(200).json({ success: true, status });
});



exports.inviteLead = async (req, res) => {
  try {
    const { societyId, userId } = req.params;
    const { teamId } = req.body;
    const presidentId = req.user._id;

    const user = await User.findById(userId);
    const society = await Society.findById(societyId);
    const president = await User.findById(presidentId);
    const team = await Team.findById(teamId);

    if (!user || !society || !president || !team) {
      return res.status(404).json({ success: false, message: 'Required data missing' });
    }
    const BASE_URL =
  process.env.NODE_ENV === "development"
    ? process.env.REACT_APP_LOCAL_CLIENT_URL
    : process.env.REACT_APP_PROD_CLIENT_URL;

    const inviteLink = `${BASE_URL}/accept-invite/${societyId}/${userId}/${teamId}`;
    const societyName = society.Societyname;
    const presidentName = president.name;
    const teamName = team.name;
    const role = "Lead";

   await sendEmail({
  email: user.email,
  subject: `You're Invited to Join ${societyName} as a Team Lead on CampusLink`,
  html: `
    <div style="font-family: Arial, sans-serif; line-height: 1.7; color: #333;">
      <h2 style="color: #007bff;">Leadership Invitation to ${societyName}</h2>

      <p>Dear <strong>${user.name}</strong>,</p>

      <p>
        We are excited to extend to you an official invitation to join 
        <strong>${societyName}</strong> on <strong>CampusLink</strong> as a 
        <strong>Team Lead</strong>.
      </p>

      <p>
        After careful review of your application and background, we believe that you would be a 
        perfect fit to lead the <strong>${teamName}</strong> team. This role offers a unique opportunity 
        to demonstrate your leadership, organize impactful initiatives, and collaborate with like-minded individuals.
      </p>

      <p>
        <strong>What to Expect:</strong><br/>
        • You'll be responsible for guiding your team members<br/>
        • You'll help shape the goals and events of the society<br/>
        • You'll work closely with the President and other leads
      </p>

      <p style="margin: 20px 0;">
        To confirm your participation and get started, please click the button below:
      </p>

      <a href="${inviteLink}" target="_blank"
         style="display: inline-block; padding: 12px 24px; background-color: #007bff; color: white; 
         text-decoration: none; border-radius: 5px; font-weight: bold;">
         Accept Invitation
      </a>

      <p style="margin-top: 16px;">
        If the button doesn’t work, you can copy and paste this link into your browser:<br/>
        <a href="${inviteLink}" style="color: #007bff;">${inviteLink}</a>
      </p>

      <hr style="margin: 24px 0;" />

      <p>
        We look forward to working with you and seeing the incredible impact you'll make on the <strong>${teamName}</strong> team.
      </p>

      <p>
        Warm regards,<br/>
        <strong>${presidentName}</strong><br/>
        President, ${societyName}
      </p>

      <p style="font-size: 0.9em; color: gray; margin-top: 20px;">
        This message was sent via CampusLink. If you have questions or need assistance, please contact support@campuslink.com.
      </p>
    </div>
  `,
});


    return res.status(200).json({ success: true, message: 'Invite sent with team assignment.' });

  } catch (err) {
    console.error("Invite error:", err);
    return res.status(500).json({ success: false, message: 'Server error while sending invite.' });
  }
};

exports.sendInterviewInvite = async (req, res) => {
  try {
    const { societyId, userId } = req.params;
    const leadId = req.user._id;

    const user = await User.findById(userId);
    const lead = await User.findById(leadId);
    const society = await Society.findById(societyId);

    if (!user || !lead || !society) {
      return res.status(404).json({ success: false, message: "User, lead, or society not found." });
    }
  const BASE_URL =
  process.env.NODE_ENV === "development"
    ? process.env.REACT_APP_LOCAL_CLIENT_URL
    : process.env.REACT_APP_PROD_CLIENT_URL;
    
    const societyName = society.Societyname;
    const leadName = lead.name;

    const acceptInterviewLink = `${BASE_URL}/accept-interview/${societyId}/${userId}`;

    await sendEmail({
      email: user.email,
      subject: `Interview Invitation for ${societyName} – CampusLink`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.7; color: #333;">
          <h2 style="color: #4CAF50;">Interview Invitation for ${societyName}</h2>

          <p>Dear <strong>${user.name}</strong>,</p>

          <p>
            We are delighted to inform you that you have been shortlisted for an interview to join 
            <strong>${societyName}</strong> through <strong>CampusLink</strong>.
          </p>

          <p>
            <strong>${leadName}</strong>, one of the team leads of the society, has personally reviewed your profile 
            and believes you could be a valuable addition to the team.
          </p>

          <p>
            <strong>What’s Next:</strong><br/>
            • This is your opportunity to share your ideas and passion<br/>
            • Showcase your potential to contribute to upcoming events and initiatives<br/>
            • Ask questions and understand the goals of ${societyName}
          </p>

          <p style="margin: 20px 0;">
            To confirm your interest and proceed with the interview process, please click the button below:
            By clicking the button you agree to participate in the interview process meanwhile you can login and navigate to your society dashboard. You can explore society events also you can ask take interview guidance by visiting Interview Guidance channel.
          </p>

          <a href="${acceptInterviewLink}" target="_blank"
             style="display: inline-block; padding: 12px 24px; background-color: #4CAF50; color: white; 
             text-decoration: none; border-radius: 5px; font-weight: bold;">
             Accept Interview Invitation
          </a>

          <p style="margin-top: 16px;">
            If the button doesn’t work, you can also copy and paste this link into your browser:<br/>
            <a href="${acceptInterviewLink}" style="color: #4CAF50;">${acceptInterviewLink}</a>
          </p>

          <hr style="margin: 24px 0;" />

          <p>
            We look forward to meeting you and learning more about how you can contribute to our team!
          </p>

          <p>
            Best regards,<br/>
            <strong>${leadName}</strong><br/>
            Team Lead, ${societyName}
          </p>

          <p style="font-size: 0.9em; color: gray; margin-top: 20px;">
            This message was sent via CampusLink. For support, contact support@campuslink.com.
          </p>
        </div>
      `
    });

     await Member.create({
      societyId,
      userId,
      role: 'member',
      status: 'pending',
      interview: {
        invitedBy: leadId,
        emailSent: true,
        scheduled: true,
      },
    });

    return res.status(200).json({ success: true, message: "Interview invite sent successfully." });

  } catch (err) {
    console.error("Error sending interview invite:", err);
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};






