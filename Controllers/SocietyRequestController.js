const SocietyRequest = require("../Model/SocietyRequest");
const Society = require("../Model/SocietyModel"); 
const User = require("../Model/userModel"); 

exports.createSocietyRequest = async (req, res, next) => {
  try {
    const { societyName, category, description, contactEmail } = req.body;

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

    // Create the society in your society collection
    const society = await Society.create({
  Societyname: request.societyName,
  universityName: request.universityName,
  category: request.category,
  description: request.description,
  PresidentName: request.contactName || "President", 
  email: request.contactEmail,
  picture: {
    url: request.societybanner.url,
    public_id: request.societybanner.public_id || "default",
  },
});


    // Mark request as approved
    request.status = "approved";
    await request.save();

    // Assign president role to the contact user (if account exists)
    const presidentUser = await User.findOne({ email: request.contactEmail });
    if (presidentUser) {
      presidentUser.role = "admin";
      presidentUser.society = society._id; // Link society
      console.log("the role of the user is ",presidentUser.role)
      await presidentUser.save();
    }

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
