const SocietyRequest = require("../Model/SocietyRequest");
const Society = require("../Model/SocietyModel"); 
const User = require("../Model/userModel"); 
const SocietyMember=require("../Model/SocietyMember");
const sendEmail = require("../utiles/email");
const mongoose = require("mongoose");
const withTransaction = require("../utiles/withTransaction");

const BASE_URL =
  process.env.NODE_ENV === "development"
    ? process.env.REACT_APP_LOCAL_CLIENT_URL
    : process.env.REACT_APP_PROD_CLIENT_URL;


exports.createSocietyRequest = async (req, res, next) => {
  await withTransaction(async (session) => {
    const { societyName, category, description, contactEmail } = req.body;
    const university=req.user?.university;
    const contactName=req.user?.name;
    // Validate required files
    if (
      !req.filesUploaded?.societybanner?.url ||
      !req.filesUploaded?.presidentialProof?.url
    ) {
      return res.status(400).json({
        success: false,
        error: "Both society banner and presidentialProof are required.",
      });
    }

    const request = await SocietyRequest.create([
      {
        societyName,
        category,
        description,
        contactEmail,
        contactName,
        university,
        societybanner: { url: req.filesUploaded.societybanner.url },
        presidentialProof: { url: req.filesUploaded.presidentialProof.url }
      }
    ], { session });

    res.status(201).json({
      success: true,
      message: "Society request submitted successfully.",
      request: request[0],
    });
  });
};

// 2️⃣ Get all pending society requests (for creator/admin)
exports.getAllPendingRequests = async (req, res, next) => {
  try {
    const requests = await SocietyRequest.find({ status: "pending" }).sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      requests,
    });
  } catch (error) {
    next(error);
  }
};

// 3️⃣ Approve a society request (admin action)
exports.approveSocietyRequest = async (req, res, next) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  
  let request, presidentUser, society;
  
  try {
    const requestId = req.params.id;
    request = await SocietyRequest.findById(requestId).session(session);

    if (!request) {
      await session.abortTransaction();
      session.endSession();
      return res.status(404).json({ success: false, message: "Request not found" });
    }

    if (request.status === "approved") {
      await session.abortTransaction();
      session.endSession();
      return res.status(400).json({ success: false, message: "Request already approved" });
    }

    presidentUser = await User.findOne({ email: request.contactEmail }).session(session);
    if (!presidentUser) {
      await session.abortTransaction();
      session.endSession();
      
      // Send email after transaction is closed
      try {
        await sendEmail({
          email: request.contactEmail,
          subject: `Action Required: Complete Your CampusLink Registration`,
          html: `
            <div style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
              <div style="text-align: center; margin-bottom: 20px;">
                <h2 style="color: #ff4d4f; margin-bottom: 10px;">Registration Required</h2>
                <p style="color: #666;">Complete your account to proceed with society creation</p>
              </div>

              <p>Dear ${request.contactName || 'Future Society President'},</p>

              <p>We received your request to create <strong>${request.societyName}</strong> at ${request.university} through CampusLink.</p>

              <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <p><strong>⚠️ Action Required:</strong> We couldn't find a CampusLink account associated with your email address:</p>
                <p style="text-align: center; font-weight: bold; color: #1890ff;">${request.contactEmail}</p>
              </div>

              <p><strong>To proceed with your society creation:</strong></p>
              <ol style="margin-left: 20px; color: #555;">
                <li>Create a CampusLink account using the email address above</li>
                <li>Submit your society creation request again</li>
                <li>Once registered, your request will be processed promptly</li>
              </ol>

              <div style="text-align: center; margin: 25px 0;">
                <a href="${BASE_URL}/register" 
                   style="display: inline-block; padding: 14px 28px; background-color: #1890ff; color: white; 
                   text-decoration: none; border-radius: 6px; font-weight: bold;">
                   Create Your Account
                </a>
              </div>

              <p>If you already have an account with a different email address, please contact support for assistance.</p>

              <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
              <p style="font-size: 0.8em; color: #777;">
                This is an automated message from CampusLink. For assistance, please contact 
                <a href="mailto:support@campuslink.com" style="color: #777;">support@campuslink.com</a>.
              </p>
            </div>
          `,
        });
      } catch (emailError) {
        console.error('Failed to send registration email:', emailError);
      }
      
      return res.status(404).json({
        success: false,
        message: "User with the provided contact email not found. Society cannot be created.",
      });
    }

    const societyArr = await Society.create([
      {
        Societyname: request.societyName,
        university: request.university,
        category: request.category,
        description: request.description,
        PresidentName: request.contactName || "President",
        email: request.contactEmail,
        picture: {
          url: request.societybanner.url,
          public_id: request.societybanner.public_id || "default",
        },
      }
    ], { session });
    society = societyArr[0];

    request.status = "approved";
    await request.save({ session });

    presidentUser.role = "admin";
    await presidentUser.save({ session });

    await SocietyMember.create([
      {
        userId: presidentUser._id,
        societyId: society._id,
        teamId: null,
        role: "admin",
        status: "approved"
      }
    ], { session });

    // Commit transaction FIRST before sending email
    await session.commitTransaction();
    session.endSession();

    // Send email AFTER transaction is committed (non-blocking)
    try {
      await sendEmail({
        email: presidentUser.email,
        subject: `🎉 Congratulations! ${request.societyName} Has Been Approved on CampusLink`,
        html: `
          <div style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
            <div style="text-align: center; margin-bottom: 20px;">
              <h2 style="color: #52c41a; margin-bottom: 10px;">Society Approved!</h2>
              <p style="color: #666;">Your society is now live on CampusLink</p>
            </div>

            <p>Dear <strong>${request.contactName || 'President'}</strong>,</p>

            <p>We are delighted to inform you that your society <strong>${request.societyName}</strong> has been officially approved and is now active on CampusLink!</p>

            <div style="background-color: #f6ffed; border: 1px solid #b7eb8f; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #52c41a; margin-bottom: 15px;">What's Next?</h3>
              <ul style="margin-left: 20px; color: #555;">
                <li>You have been appointed as the <strong>President (Admin)</strong> of your society</li>
                <li>Your society dashboard is now accessible</li>
                <li>You can start creating teams, channels, and events</li>
                <li>Begin inviting members to join your society</li>
              </ul>
            </div>

            <div style="text-align: center; margin: 25px 0;">
              <a href="${BASE_URL}/login" 
                 style="display: inline-block; padding: 14px 28px; background-color: #52c41a; color: white; 
                 text-decoration: none; border-radius: 6px; font-weight: bold;">
                 Log in to your Society Dashboard
              </a>
            </div>

            <p><strong>Getting Started Tips:</strong></p>
            <ul style="margin-left: 20px; color: #555;">
              <li>Set up your society's teams and organizational structure</li>
              <li>Create channels for different types of communication</li>
              <li>Plan and announce your first society event</li>
              <li>Customize your society settings and preferences</li>
            </ul>

            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="font-size: 0.8em; color: #777;">
              Welcome to CampusLink! For guidance on managing your society, visit our 
              <a href="${process.env.CLIENT_URL}/help" style="color: #777;">help center</a> or contact 
              <a href="mailto:support@campuslink.com" style="color: #777;">support@campuslink.com</a>.
            </p>
          </div>
        `,
      });
    } catch (emailError) {
      console.error('Failed to send approval email:', emailError);
      // Don't fail the request if email fails
    }

    res.status(200).json({
      success: true,
      message: "Society request approved and society created successfully.",
      society,
    });

  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    
    console.error('Society Approval Error:', {
      error: error.message,
      stack: error.stack,
      requestId: req.params.id,
      timestamp: new Date().toISOString()
    });
    
    next(error);
  }
};

// 4️⃣ Reject society request

exports.rejectSocietyRequest = async (req, res, next) => {
  await withTransaction(async (session) => {
    const requestId = req.params.id;
    const request = await SocietyRequest.findById(requestId).session(session);

    if (!request) {
      return res.status(404).json({ success: false, message: "Request not found" });
    }

    if (request.status === "rejected") {
      return res.status(400).json({ success: false, message: "Request already rejected" });
    }

    request.status = "rejected";
    await request.save({ session });

    await sendEmail({
      email: request.contactEmail,
      subject: `Update on Your Society Request: ${request.societyName}`,
      html: `
        <div style="font-family: Arial, Helvetica, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto;">
          <div style="text-align: center; margin-bottom: 20px;">
            <h2 style="color: #ff4d4f; margin-bottom: 10px;">Society Request Update</h2>
            <p style="color: #666;">Regarding your society creation request</p>
          </div>
          <p>Dear ${request.contactName || 'Applicant'},</p>
          <p>Thank you for your interest in creating <strong>${request.societyName}</strong> on CampusLink.</p>
          <div style="background-color: #fff2f0; border: 1px solid #ffccc7; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p>After careful review, we regret to inform you that your society creation request <strong>could not be approved</strong> at this time.</p>
          </div>
          <p><strong>Possible reasons may include:</strong></p>
          <ul style="margin-left: 20px; color: #555;">
            <li>Duplicate or similar society already exists</li>
            <li>Incomplete or insufficient information provided</li>
            <li>Does not meet platform guidelines or policies</li>
            <li>University verification requirements not met</li>
          </ul>
          <p>If you believe this decision was made in error or would like more specific feedback, please don't hesitate to reach out to our support team.</p>
          <div style="text-align: center; margin: 25px 0;">
            <a href="mailto:support@campuslink.com" 
               style="display: inline-block; padding: 14px 28px; background-color: #1890ff; color: white; 
               text-decoration: none; border-radius: 6px; font-weight: bold;">
               Contact Support
            </a>
          </div>
          <p>We encourage you to review our society creation guidelines and consider submitting a new request in the future.</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
          <p style="font-size: 0.8em; color: #777;">
            This is an automated message from CampusLink. For further assistance, please contact 
            <a href="mailto:support@campuslink.com" style="color: #777;">support@campuslink.com</a>.
          </p>
        </div>
      `,
    });

    res.status(200).json({
      success: true,
      message: "Society request has been rejected.",
    });
  });
};

// 5️⃣ (Optional) Delete a request

exports.deleteSocietyRequest = async (req, res, next) => {
  await withTransaction(async (session) => {
    const requestId = req.params.id;
    await SocietyRequest.findByIdAndDelete(requestId).session(session);

    res.status(200).json({
      success: true,
      message: "Society request deleted successfully.",
    });
  });
};
