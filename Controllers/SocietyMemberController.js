const catchAsyncErrors = require("../Middleware/catchAsyncErrors");
const ErrorHandler = require("../utiles/Errorhandler");
const Member=require("../Model/SocietyMember")
const User = require("../Model/userModel")
const Society = require("../Model/SocietyModel")
const sendEmail = require("../utiles/email")
const Team = require("../Model/TeamModel")
const mongoose = require("mongoose");

 const BASE_URL =
      process.env.NODE_ENV === "development"
        ? process.env.REACT_APP_LOCAL_CLIENT_URL
        : process.env.REACT_APP_PROD_CLIENT_URL;

const withTransaction = require("../utiles/withTransaction");
const TeamMember = require("../Model/TeamMember");

exports.updateSocietyMember=catchAsyncErrors(async(req,res,next)=>{
        const { memberId } = req.params;
        const { role, status, teamId } = req.body;

       console.log("The body", req.body)
        // Update the member's role in the database
        const updatedMember = await Member.findByIdAndUpdate(
          memberId,
          { role, status, teamId },
          { new: true }
        );

        // Find TeamMember record for this member and team
        let teamMember = await TeamMember.findOne({
          teamId: teamId,
          societyMemberId: memberId
        });

        if (teamMember) {
          // Update role if record exists
          teamMember.role = role;
          await teamMember.save();
        } else {
          // Create new TeamMember record
          teamMember = await TeamMember.create({
            teamId: teamId,
            societyMemberId: memberId,
            role: role
          });
        }

        if (!updatedMember) {
          return res.status(404).json({ message: 'Member not found' });
        }

        res.status(200).json({ success: true, member: updatedMember, teamMember });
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

  const teamMember = await TeamMember.create({
    teamId: teamId,
    societyMemberId: memberId,
    role: 'lead'
  });
  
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
    await withTransaction(async (session) => {
      const { societyId, userId } = req.params;
      const { teamId } = req.body;
      const presidentId = req.user._id;

      const user = await User.findById(userId).session(session);
      const society = await Society.findById(societyId).session(session);
      const president = await User.findById(presidentId).session(session);
      const team = await Team.findById(teamId).session(session);

      if (!user || !society || !president || !team) {
        return res.status(404).json({ success: false, message: 'Required data missing' });
      }

      const inviteLink = `${BASE_URL}/accept-invite/${societyId}/${userId}/${teamId}`;
      const societyName = society.Societyname;
      const presidentName = president.name;
      const teamName = team.name;
      const role = "Lead";

     await sendEmail({
  email: user.email,
  subject: `🎯 Leadership Opportunity: Team Lead for ${teamName} at ${societyName} on CampusLink`,
  html: `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Team Lead Invitation</title>
    </head>
    <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; background-color: #f7f9fc;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #28a745 0%, #1e7e34 100%); padding: 30px; text-align: center;">
                <h1 style="color: white; margin: 0; font-size: 28px;">CampusLink</h1>
                <p style="color: rgba(255,255,255,0.8); margin: 10px 0 0; font-size: 16px;">Connecting Campus Communities</p>
            </div>
            
            <!-- Main Content -->
            <div style="padding: 30px;">
                <div style="text-align: center; margin-bottom: 25px;">
                    <h2 style="color: #28a745; margin-bottom: 10px; font-size: 24px;">Team Leadership Invitation</h2>
                    <div style="background-color: #f0fff4; padding: 15px; border-radius: 8px; border-left: 4px solid #28a745;">
                        <p style="margin: 0; font-weight: bold; color: #28a745;">${societyName}</p>
                        <p style="margin: 5px 0 0; color: #1e7e34;">${teamName} Team Lead Role</p>
                    </div>
                </div>
                
                <p>Dear <strong>${user.name}</strong>,</p>
                
                <p>On behalf of <strong>${societyName}</strong>, we are thrilled to invite you to join our leadership team as the <strong>Team Lead for ${teamName}</strong> on CampusLink.</p>
                
                <p>Your application and background have impressed us, and we believe you possess the perfect blend of skills and passion to lead the <strong>${teamName}</strong> team to new heights.</p>
                
                <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3 style="color: #28a745; margin-top: 0;">Your Role as Team Lead:</h3>
                    <ul style="margin-bottom: 0;">
                        <li>Guide and mentor your team members towards achieving collective goals</li>
                        <li>Organize and oversee team projects and initiatives</li>
                        <li>Collaborate with the President and other team leads</li>
                        <li>Represent your team in society meetings and events</li>
                        <li>Help shape the strategic direction of ${societyName}</li>
                        <li>Foster a positive and productive team environment</li>
                    </ul>
                </div>
                
                <p>This is an excellent opportunity to develop your leadership skills while making a meaningful impact on our campus community.</p>
                
                <div style="text-align: center; margin: 30px 0;">
                    <p style="margin-bottom: 15px; font-weight: bold;">Ready to accept this exciting leadership role?</p>
                    <a href="${inviteLink}" target="_blank"
                       style="display: inline-block; padding: 14px 35px; background: linear-gradient(135deg, #28a745 0%, #1e7e34 100%); 
                       color: white; text-decoration: none; border-radius: 50px; font-weight: bold; font-size: 16px; 
                       box-shadow: 0 4px 12px rgba(40, 167, 69, 0.3);">
                       Accept Team Lead Role
                    </a>
                </div>
                
                <div style="background-color: #fff8e6; padding: 15px; border-radius: 8px; border-left: 4px solid #ffc107; margin: 25px 0;">
                    <p style="margin: 0; color: #856404;"><strong>Note:</strong> This invitation will expire in 7 days. If you have any questions about the role, please don't hesitate to contact ${presidentName}.</p>
                </div>
                
                <p>If the button doesn't work, copy and paste this URL into your browser:</p>
                <p style="word-break: break-all; background-color: #f5f5f5; padding: 12px; border-radius: 4px;">
                    <a href="${inviteLink}" style="color: #28a745;">${inviteLink}</a>
                </p>
                
                <hr style="border: none; border-top: 1px solid #eaeaea; margin: 30px 0;">
                
                <p>We're excited about the prospect of you bringing your unique talents and energy to lead the <strong>${teamName}</strong> team.</p>
                
                <p>Warm regards,<br>
                <strong>${presidentName}</strong><br>
                President, ${societyName}<br>
                <a href="mailto:${president.email}" style="color: #28a745;">${president.email}</a></p>
                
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

      await Member.findOneAndUpdate(
        { userId: userId, societyId: societyId },
        { status: 'accepted', teamId: teamId },
        { session }
      );

      return res.status(200).json({ success: true, message: 'Invite sent with team assignment.' });
    });
  } catch (err) {
    console.error("Invite error:", err);
    return res.status(500).json({ success: false, message: 'Server error while sending invite.' });
  }
};
exports.inviteVicePresident = async (req, res) => {
  try {
    console.log("The role of the user is ", req.user.role);
    const { societyId, userId } = req.params;
    const presidentId = req.user._id;

    const user = await User.findById(userId);
    const society = await Society.findById(societyId);
    const president = await User.findById(presidentId);

    if (!user || !society || !president) {
      return res.status(404).json({ success: false, message: 'Required data missing' });
    }

    const inviteLink = `${BASE_URL}/accept-invite/${societyId}/${userId}/vice-president`;
    const societyName = society.Societyname;
    const presidentName = president.name;
    const role = "Vice President";

    await sendEmail({
      email: user.email,
      subject: `🏆 Leadership Opportunity: Vice President of ${societyName} on CampusLink`,
      html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Vice President Invitation</title>
        </head>
        <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 0; background-color: #f7f9fc;">
            <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
                <!-- Header -->
                <div style="background: linear-gradient(135deg, #0066cc 0%, #003366 100%); padding: 30px; text-align: center;">
                    <h1 style="color: white; margin: 0; font-size: 28px;">CampusLink</h1>
                    <p style="color: rgba(255,255,255,0.8); margin: 10px 0 0; font-size: 16px;">Connecting Campus Communities</p>
                </div>
                
                <!-- Main Content -->
                <div style="padding: 30px;">
                    <div style="text-align: center; margin-bottom: 25px;">
                        <h2 style="color: #0066cc; margin-bottom: 10px; font-size: 24px;">Leadership Invitation</h2>
                        <div style="background-color: #f0f7ff; padding: 15px; border-radius: 8px; border-left: 4px solid #0066cc;">
                            <p style="margin: 0; font-weight: bold; color: #0066cc;">${societyName}</p>
                            <p style="margin: 5px 0 0; color: #004080;">Vice President Role</p>
                        </div>
                    </div>
                    
                    <p>Dear <strong>${user.name}</strong>,</p>
                    
                    <p>On behalf of <strong>${societyName}</strong>, I am delighted to extend this special invitation for you to join our leadership team as <strong>Vice President</strong> on CampusLink.</p>
                    
                    <div style="background-color: #f9f9f9; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <h3 style="color: #0066cc; margin-top: 0;">Your Role as Vice President:</h3>
                        <ul style="margin-bottom: 0;">
                            <li>Support the President in strategic planning and decision-making</li>
                            <li>Oversee committee activities and project execution</li>
                            <li>Represent the society in official functions and events</li>
                            <li>Mentor and guide other society members</li>
                            <li>Help shape the future direction of ${societyName}</li>
                        </ul>
                    </div>
                    
                    <p>Your unique skills and previous contributions have stood out, making you the ideal candidate for this important position.</p>
                    
                    <div style="text-align: center; margin: 30px 0;">
                        <p style="margin-bottom: 15px; font-weight: bold;">Ready to accept this leadership opportunity?</p>
                        <a href="${inviteLink}" target="_blank"
                           style="display: inline-block; padding: 14px 35px; background: linear-gradient(135deg, #0066cc 0%, #004d99 100%); 
                           color: white; text-decoration: none; border-radius: 50px; font-weight: bold; font-size: 16px; 
                           box-shadow: 0 4px 12px rgba(0, 102, 204, 0.3);">
                           Accept Vice President Role
                        </a>
                    </div>
                    
                    <div style="background-color: #fff8e6; padding: 15px; border-radius: 8px; border-left: 4px solid #ffc107; margin: 25px 0;">
                        <p style="margin: 0; color: #856404;"><strong>Note:</strong> This invitation will expire in 7 days. If you have questions, please contact ${presidentName} directly.</p>
                    </div>
                    
                    <p>If the button doesn't work, copy and paste this URL into your browser:</p>
                    <p style="word-break: break-all; background-color: #f5f5f5; padding: 12px; border-radius: 4px;">
                        <a href="${inviteLink}" style="color: #0066cc;">${inviteLink}</a>
                    </p>
                    
                    <hr style="border: none; border-top: 1px solid #eaeaea; margin: 30px 0;">
                    
                    <p>We're excited about the potential of working together to take ${societyName} to new heights.</p>
                    
                    <p>Warm regards,<br>
                    <strong>${presidentName}</strong><br>
                    President, ${societyName}<br>
                    <a href="mailto:${president.email}" style="color: #0066cc;">${president.email}</a></p>
                    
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

    await Member.findOneAndUpdate(
      { userId: userId, societyId: societyId },
      { status: 'accepted', teamId: null, role: 'vice-president' }
    );

    return res.status(200).json({ success: true, message: 'Vice President invitation sent successfully.' });

  } catch (err) {
    console.error("Invite error:", err);
    return res.status(500).json({ success: false, message: 'Server error while sending invitation.' });
  }
};

exports.sendInterviewInvite = async (req, res) => {
  await withTransaction(async (session) => {
    const { societyId, userId } = req.params;
    const { interviewDetails } = req.body;
    const leadId = req.user._id;

    const user = await User.findById(userId).session(session);
    const lead = await User.findById(leadId).session(session);
    const society = await Society.findById(societyId).session(session);

    if (!user || !lead || !society) {
      return res.status(404).json({ success: false, message: "User, lead, or society not found." });
    }
 
    const societyName = society.Societyname;
    const leadName = lead.name;
    const acceptInterviewLink = `${BASE_URL}/accept-interview/${societyId}/${userId}`;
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
          <p>We are delighted to inform you that you have been shortlisted for an interview to join 
            <strong> ${societyName}</strong> through <strong>CampusLink</strong>.
          </p>
          <p><strong>${leadName}</strong>, the team lead of the society, has personally reviewed your profile 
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
          <p>Best regards,<br/>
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

    await Member.create([
      {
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
      }
    ], { session });

    return res.status(200).json({ success: true, message: "Interview invite sent successfully." });
  });
};

exports.InductionRejectionMail = async (req, res) => {
  await withTransaction(async (session) => {
    const { societyId, userId } = req.params;
    const leadId = req.user._id;
    const lead = await User.findById(leadId).session(session);
    const user = await User.findById(userId).session(session);
    const society = await Society.findById(societyId).session(session);

    if (!user || !lead || !society) {
      return res.status(404).json({ success: false, message: "User, lead, or society not found." });
    }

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
      { userId: userId, societyId: societyId },
      { status: 'rejected' },
      { session }
    );

    return res.status(200).json({ success: true, message: "Rejection email sent successfully." });
  });
};

exports.sendInterviewRejectionMail = async (req, res) => {
  await withTransaction(async (session) => {
    const { societyId, userId } = req.params;
    const leadId = req.user._id;

    const user = await User.findById(userId).session(session);
    const lead = await User.findById(leadId).session(session);
    const society = await Society.findById(societyId).session(session);

    if (!user) {
      return res.status(404).json({ success: false, message: "Applicant user not found." });
    }
    if (!lead) {
      return res.status(404).json({ success: false, message: "Your user account (as lead) not found." });
    }
    if (!society) {
      return res.status(404).json({ success: false, message: "Society not found." });
    }

    const updatedMember = await Member.findOneAndUpdate(
      { userId, societyId },
      { status: 'rejected' },
      { new: true, session }
    );

    if (!updatedMember) {
      throw new Error("Member record not found for updating status.");
    }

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

    await sendEmail({
      email: user.email,
      subject: emailSubject,
      html: emailHtml,
    });

    return res.status(200).json({
      success: true,
      message: "Rejection email sent successfully and member status updated.",
    });
  });
};

// Send acceptance email to selected candidate after interview
exports.sendAcceptanceEmail = async (req, res) => {
  await withTransaction(async (session) => {
    const { societyId, userId } = req.params;
    const leadId = req.user._id;

    const user = await User.findById(userId).session(session);
    const lead = await User.findById(leadId).session(session);
    const society = await Society.findById(societyId).session(session);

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
      { userId: userId, societyId: societyId },
      { status: 'accepted' },
      { session }
    );

    return res.status(200).json({ success: true, message: "Acceptance email sent successfully." });
  });
};