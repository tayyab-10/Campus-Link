const SocietyRequest = require("../Model/SocietyRequest");
const Society = require("../Model/SocietyModel"); 
const User = require("../Model/userModel"); 
const SocietyMember=require("../Model/SocietyMember");
const sendEmail = require("../utiles/email");

exports.createSocietyRequest = async (req, res, next) => {
  try {
    const { societyName, category, description, contactEmail } = req.body;
    const university=req.user?.university;
    const contactName=req.user?.name;
    // Validate required files
    if (
      !req.filesUploaded?.societybanner?.[0]?.url ||
      !req.filesUploaded?.presidentialProof?.[0]?.url
    ) {
      return res.status(400).json({
        success: false,
        error: "Both society banner and presidentialProof are required.",
      });
    }

    const request = await SocietyRequest.create({
      societyName,
      category,
      description,
      contactEmail,
      contactName,
      university,
      societybanner: { url: req.filesUploaded.societybanner[0].url },
      presidentialProof: { url: req.filesUploaded.presidentialProof[0].url }
    });

    res.status(201).json({
      success: true,
      message: "Society request submitted successfully.",
      request,
    });
  } catch (error) {
    next(error);
  }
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
  try {
    const requestId = req.params.id;
    const request = await SocietyRequest.findById(requestId);

    if (!request) {
      return res.status(404).json({ success: false, message: "Request not found" });
    }

    if (request.status === "approved") {
      return res.status(400).json({ success: false, message: "Request already approved" });
    }

    // Step 1: Find the user and assign role/admin
    const presidentUser = await User.findOne({ email: request.contactEmail });
    if (!presidentUser) {
      await sendEmail({
        email: request.contactEmail,
        subject: `Action Required: Society Request Not Approved`,
        html: `
          <p>Hello,</p>
          <p>We received your request to create the society <strong>${request.societyName}</strong> at ${request.university}, but we could not approve it because there is no registered user on CampusLink with your email address: <strong>${request.contactEmail}</strong>.</p>
          <p>Please register an account on CampusLink using this email and submit the request again.</p>
          <br/>
          <p>Thank you,<br/>CampusLink Admin Team</p>
        `,
      });
      return res.status(404).json({
        success: false,
        message: "User with the provided contact email not found. Society cannot be created.",
      });
    }

    // Step 2: Create the Society
    const society = await Society.create({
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
    });

    // Step 3: Update request status
    request.status = "approved";
    await request.save();

    presidentUser.role = "admin";
    await presidentUser.save();

    // Step 4: Create society member record for admin
    await SocietyMember.create({
      userId: presidentUser._id,
      societyId: society._id,
      teamId: null, // Set teamId if needed, or handle it later
      role: "admin",
    });

      await sendEmail({
      email: presidentUser.email,
      subject: `Your Society "${request.societyName}" Has Been Approved`,
      html: `
        <p>Dear ${request.contactName || 'User'},</p>
        <p>Congratulations! Your society request for <strong>${request.societyName}</strong> has been approved and the society has been successfully created on CampusLink.</p>
        <p>You have been assigned as the <strong>President (Admin)</strong> of this society.</p>
        <br/>
        <p>Start engaging with your members and organizing events through your society dashboard.</p>
        <br/>
        <p>Best wishes,<br/>CampusLink Team</p>
      `,
    });

    res.status(200).json({
      success: true,
      message: "Society request approved and society created successfully.",
      society,
    });
  } catch (error) {
    next(error);
  }
};

// 4️⃣ Reject society request
exports.rejectSocietyRequest = async (req, res, next) => {
  try {
    const requestId = req.params.id;
    const request = await SocietyRequest.findById(requestId);

    if (!request) {
      return res.status(404).json({ success: false, message: "Request not found" });
    }

    if (request.status === "rejected") {
      return res.status(400).json({ success: false, message: "Request already rejected" });
    }

    request.status = "rejected";
    await request.save();

      // Send rejection email
    await sendEmail({
      email: request.contactEmail,
      subject: `Your Society Request "${request.societyName}" Was Not Approved`,
      html: `
        <p>Hello ${request.contactName || 'User'},</p>
        <p>We regret to inform you that your request to create the society <strong>${request.societyName}</strong> has been rejected.</p>
        <p>This decision may be due to policy or eligibility criteria not being met. You may reach out to CampusLink support for more information if needed.</p>
        <br/>
        <p>Regards,<br/>CampusLink Team</p>
      `,
    });

    res.status(200).json({
      success: true,
      message: "Society request has been rejected.",
    });
  } catch (error) {
    next(error);
  }
};

// 5️⃣ (Optional) Delete a request
exports.deleteSocietyRequest = async (req, res, next) => {
  try {
    const requestId = req.params.id;
    await SocietyRequest.findByIdAndDelete(requestId);

    res.status(200).json({
      success: true,
      message: "Society request deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};
