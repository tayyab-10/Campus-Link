const catchAsyncErrors = require("../Middleware/catchAsyncErrors");
const ErrorHandler = require("../utiles/Errorhandler");
const Member=require("../Model/SocietyMember")
const User = require("../Model/userModel")
const Society = require("../Model/SocietyModel")
const sendEmail = require("../utiles/email")
const Team = require("../Model/TeamModel")
const mongoose = require("mongoose");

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

      await Member.findOneAndUpdate(
        { userId: userId, societyId: societyId },
        { status: 'accepted', teamId: teamId }
      );

    return res.status(200).json({ success: true, message: 'Invite sent with team assignment.' });

  } catch (err) {
    console.error("Invite error:", err);
    return res.status(500).json({ success: false, message: 'Server error while sending invite.' });
  }
};

exports.sendInterviewInvite = async (req, res) => {
  try {
    const { societyId, userId } = req.params;
    const { interviewDetails } = req.body;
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

    // Format the interview details based on mode
    const formatInterviewDetails = () => {
      if (interviewDetails.mode === 'online') {
        return `
          <strong>Mode:</strong> Online Interview<br/>
          <strong>Date:</strong> ${interviewDetails.date}<br/>
          <strong>Time:</strong> ${interviewDetails.time}<br/>
          <strong>Meeting Link:</strong> <a href="${interviewDetails.meetingLink}" style="color: #4CAF50;">${interviewDetails.meetingLink}</a>
        `;
      } else {
        return `
          <strong>Mode:</strong> In-Person Interview<br/>
          <strong>Date:</strong> ${interviewDetails.date}<br/>
          <strong>Time:</strong> ${interviewDetails.time}<br/>
          <strong>Location:</strong> ${interviewDetails.location || 'To be confirmed'}
        `;
      }
    };

    await sendEmail({
      email: user.email,
      subject: `Interview Invitation for ${societyName} – CampusLink`,
      html: `
        <div style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
          <div style="text-align: center; margin-bottom: 20px;">
            <h2 style="color: #4CAF50; margin-bottom: 10px;">Interview Invitation</h2>
            <p style="color: #666; font-size: 1.1em;">You've been invited to interview with ${societyName}</p>
          </div>

          <p>Dear <strong>${user.name}</strong>,</p>

          <p>
            We are delighted to inform you that you have been shortlisted for an interview to join 
            <strong> ${societyName}</strong> through <strong>CampusLink</strong>.
          </p>

          <p>
            <strong>${leadName}</strong>, the team lead of the society, has personally reviewed your profile 
            and believes you could be a valuable addition to our team.
          </p>

          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="color: #4CAF50; margin-bottom: 15px;">Interview Details</h3>
            ${formatInterviewDetails()}
          </div>

          <div style="margin: 20px 0;">
            <p><strong>What to Expect:</strong></p>
            <ul style="margin-left: 20px; color: #555;">
              <li>This is your opportunity to share your ideas and passion</li>
              <li>Showcase your potential to contribute to upcoming events and initiatives</li>
              <li>Ask questions and understand the goals of ${societyName}</li>
              <li>The interview will typically last 20-30 minutes</li>
            </ul>
          </div>

          <p style="margin: 20px 0;">
            To confirm your participation in the interview process, please click the button below:
          </p>

          <div style="text-align: center; margin: 25px 0;">
            <a href="${acceptInterviewLink}" target="_blank"
               style="display: inline-block; padding: 14px 28px; background-color: #4CAF50; color: white; 
               text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">
               Accept Interview Invitation
            </a>
          </div>

          <p style="color: #666; font-size: 0.9em;">
            By clicking this button, you agree to participate in the interview process. You can also 
            explore society events and get interview guidance by visiting your society dashboard.
          </p>

          <p style="margin-top: 16px; color: #777;">
            If the button doesn't work, you can also copy and paste this link into your browser:<br/>
            <a href="${acceptInterviewLink}" style="color: #4CAF50; word-break: break-all;">${acceptInterviewLink}</a>
          </p>

          <hr style="border: none; border-top: 1px solid #eee; margin: 24px 0;" />

          <p style="color: #555;">
            We look forward to meeting you and learning more about how you can contribute to our team!
          </p>

          <p>
            Best regards,<br/>
            <strong>${leadName}</strong><br/>
            Team Lead, ${societyName}
          </p>

          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
          <p style="font-size: 0.8em; color: #777;">
            This is an automated message sent via the CampusLink platform. Please do not reply directly to this email.
            For support, please contact <a href="mailto:support@campuslink.com" style="color: #777;">support@campuslink.com</a>.
          </p>
        </div>
      `
    });

    await Member.create({
      societyId,
      userId,
      role: 'member',
      status: 'interview',
      interview: {
        invitedBy: leadId,
        emailSent: true,
        scheduled: true,
        date: interviewDetails.date ? new Date(interviewDetails.date) : undefined,
        time: interviewDetails.time || undefined,
        mode: interviewDetails.mode || undefined,
        location: interviewDetails.location || undefined,
        meetingLink: interviewDetails.meetingLink || undefined
      },
    });

    return res.status(200).json({ success: true, message: "Interview invite sent successfully." });

  } catch (err) {
    console.error("Error sending interview invite:", err);
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

exports.InductionRejectionMail = async (req, res) => {
  try {
    const { societyId, userId } = req.params;
    const leadId = req.user._id;
    const lead = await User.findById(leadId);
    const user = await User.findById(userId);
    const society = await Society.findById(societyId);

    if (!user || !lead || !society) {
      return res.status(404).json({ success: false, message: "User, lead, or society not found." });
    }

    // Send rejection email
    await sendEmail({
      email: user.email,
      subject: `You are not selected for the Interview process at - ${society.Societyname}`,
      html: `
       <div style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
    <p>Dear <strong>${user.name}</strong>,</p>

    <p>Thank you for your interest in <strong>${society.Societyname}</strong> and for taking the time to apply through CampusLink.</p>

    <p>We have now completed our review of all applications. While we were impressed with your qualifications, we have decided to move forward with other candidates whose experience more closely aligns with our current needs for this specific induction cycle.</p>

    <p>This decision was not an easy one, and we sincerely appreciate your desire to be a part of our team. We encourage you to continue developing your skills and to apply for future opportunities with <strong>${society.Societyname}</strong>.</p>

    <p>We wish you the very best in your academic pursuits and future endeavors.</p>

    <p>
        Sincerely,<br/>
        <strong>${lead.name}</strong><br/>
        Team Lead, ${society.Societyname}
    </p>

    <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
    <p style="font-size: 0.8em; color: #777;">
        This is an automated message sent via the CampusLink platform. Please do not reply directly to this email.
        For support, please contact <a href="mailto:support@campuslink.com" style="color: #777;">support@campuslink.com</a>.
    </p>
    </div>
      `
    });

     await Member.findOneAndUpdate(
      { userId: userId, societyId: societyId }, // Query object to find the member
      { status: 'rejected' } // Update object
    );

    return res.status(200).json({ success: true, message: "Rejection email sent successfully." });

  } catch (err) {
    console.error("Error sending rejection email:", err);
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

exports.sendInterviewRejectionMail = async (req, res) => {
  try {
    const { societyId, userId } = req.params;
    const leadId = req.user._id;

    // Fetch all necessary data in parallel for efficiency
    const [user, lead, society] = await Promise.all([
      User.findById(userId),
      User.findById(leadId),
      Society.findById(societyId)
    ]);

    // Validate essential data exists
    if (!user) {
      return res.status(404).json({ success: false, message: "Applicant user not found." });
    }
    if (!lead) {
      return res.status(404).json({ success: false, message: "Your user account (as lead) not found." });
    }
    if (!society) {
      return res.status(404).json({ success: false, message: "Society not found." });
    }

    // Update member status to 'rejected'
    const updatedMember = await Member.findOneAndUpdate(
      { userId, societyId },
      { status: 'rejected' },
      { new: true }
    );

    if (!updatedMember) {
      throw new Error("Member record not found for updating status.");
    }

    // Prepare and send email
    const emailSubject = `Update on Your Application for ${society.Societyname}`;
    const emailHtml = `
<div style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
    <p>Dear <strong>${user.name}</strong>,</p>
    <p>Thank you for your interest in <strong>${society.Societyname}</strong> and for taking the time to interview with us via CampusLink.</p>

    <p>We have now completed our review of all candidates. While we were impressed with your qualifications and enjoyed learning more about your skills, we have decided to move forward with another candidate for this particular cycle.</p>

    <p>This decision was not an easy one, and we sincerely appreciate your desire to be a part of our team. We encourage you to continue developing your skills and to apply for future opportunities with <strong>${society.Societyname}</strong>.</p>

    <p>We wish you the very best in your academic pursuits and future endeavors.</p>  
    <p>
        Sincerely,<br/>
        <strong>${lead.name}</strong><br/>
        Team Lead, ${society.Societyname}
    </p>
    <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
    <p style="font-size: 0.8em; color: #777;">
        This is an automated message sent via the CampusLink platform. Please do not reply directly to this email.
        For support, please contact <a href="mailto:support@campuslink.com" style="color: #777;">support@campuslink.com</a>.
    </p>
</div>
    `;

    // Send email
    await sendEmail({
      email: user.email,
      subject: emailSubject,
      html: emailHtml,
    });

    return res.status(200).json({
      success: true,
      message: "Rejection email sent successfully and member status updated.",
    });

  } catch (err) {
    console.error("Error in sendInterviewRejectionMail:", err);

    return res.status(500).json({
      success: false,
      message: "An internal server error occurred. The action was not completed.",
      error: process.env.NODE_ENV === 'development' ? err.message : undefined,
    });
  }
};

// Send acceptance email to selected candidate after interview
exports.sendAcceptanceEmail = async (req, res) => {
  try {
    const { societyId, userId } = req.params;
    const leadId = req.user._id;

    const user = await User.findById(userId);
    const lead = await User.findById(leadId);
    const society = await Society.findById(societyId);

    if (!user || !lead || !society) {
      return res.status(404).json({ success: false, message: "User, lead, or society not found." });
    }

    const societyName = society.Societyname;
    const leadName = lead.name;

    await sendEmail({
      email: user.email,
      subject: `Congratulations! You Have Been Selected for ${societyName} – CampusLink`,
      html: `
       <div style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
    <p>Dear <strong>${user.name}</strong>,</p>

    <p>On behalf of the entire team, we are delighted to inform you that you have been selected to join <strong>${societyName}</strong>!</p>

    <p>Your application and interview demonstrated exceptional potential, and we were thoroughly impressed with your enthusiasm and qualifications. We are confident that you will be a valuable asset to our society and contribute greatly to our upcoming projects and events.</p>

    <p><strong>Your Next Steps:</strong></p>
    <ol style="margin-top: 0; padding-left: 20px;">
        <li>Please log in to your <a href="https://campus-link.app/login" style="color: #1a73e8; text-decoration: none;">CampusLink account</a> to access your new society dashboard.</li>
        <li>Take a moment to review the society information and upcoming events posted there.</li>
        <li>An invitation to the official society communication group (e.g., WhatsApp, Discord) will be sent to you shortly via the platform.</li>
    </ol>

    <p>We are excited to welcome you officially and look forward to achieving great things together.</p>

    <p>
        Sincerely,<br/>
        <strong>${leadName}</strong><br/>
        Team Lead<br/>
        ${societyName}
    </p>

    <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
    <p style="font-size: 0.8em; color: #777;">
        This is an automated notification sent via the CampusLink platform. For support, please contact <a href="mailto:support@campuslink.com" style="color: #777;">support@campuslink.com</a>.
    </p>
</div>
      `
    });
      await Member.findOneAndUpdate(
      { userId: userId, societyId: societyId }, // Query object to find the member
      { status: 'accepted' } // Update object
    );

    return res.status(200).json({ success: true, message: "Acceptance email sent successfully." });
  } catch (err) {
    console.error("Error sending acceptance email:", err);
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};