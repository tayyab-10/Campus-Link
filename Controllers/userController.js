const ErrorHandler = require("../utiles/Errorhandler");
const catchAsyncError = require("../Middleware/catchAsyncErrors");
const User = require("../Model/userModel");
const bcrypt = require("bcryptjs");
const sendToken = require("../utiles/jwtToken");
const sendEmail = require("../utiles/email");
const crypto = require("crypto");
const cloudinary = require("cloudinary").v2;
const generateOTP = require("../utiles/generateOTP"); // We'll create this small util function
const logEvent = require("../Middleware/logger");


exports.registerUser = catchAsyncError(async (req, res, next) => {
  const { name, email, password, university } = req.body;
  
  // Check for existing user
  const foundUser = await User.findOne({ email });
  if (foundUser) {
    return res.status(400).json({ message: "User exists" });
  }

  // Handle avatar safely
  const avatar = req.filesUploaded?.avatar?.[0] || {
    public_id: "default_avatar",
    url: "https://res.cloudinary.com/your-cloud/image/upload/v123/default_avatar.png"
  };

  // Create user
  const user = await User.create({
    name,
    email,
    password,
    university,
    avatar: {
      public_id: avatar.public_id,
      url: avatar.url
    }
  });

  sendToken(user, 201, res);
});

exports.loginuser = catchAsyncError(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return next(new ErrorHandler("Please enter email & password", 400));
  }

  const user = await User.findOne({ email }).select("+password");
  if (!user) {
    logEvent(`Failed login attempt - Invalid email: ${email}`);
    return next(new ErrorHandler("Invalid email or password", 401));
  }

  const isMatched = await bcrypt.compare(password, user.password);
  if (!isMatched) {
    logEvent(`Failed login - Wrong password for ${email}`, user._id);
    return next(new ErrorHandler("Invalid email or password", 401));
  }

  // MFA is on
  if (user.isMFAEnabled) {
    const otp = generateOTP();
    user.MFASecret  = otp;
    user.MFAExpires = Date.now() + 10 * 60 * 1000; // 10 mins
    await user.save({ validateBeforeSave: false });

    await sendEmail({
      email:   user.email,
      subject: "Your CampusLink Login OTP",
      html: `
        <h2>CampusLink - MFA Code</h2>
        <p>Your one-time code is:</p>
        <h1>${otp}</h1>
        <p>It expires in 10 minutes.</p>
      `
    });

    return res.status(200).json({
      success: true,
      isMFAEnabled: true,
      message: `OTP sent to ${user.email}`
    });
  }
  logEvent(`Successful login`, user._id);
  // No MFA: normal login
  return sendToken(user, 200, res);
});


// SignIn Using Google

exports.signInUsingGoogle = async (req, res, next) => {
  console.log(req.body);
  const { email, name, password, photoUrl } = req.body;
  // Check if email and password are provided
  if (!email || !password) {
    return next(new ErrorHandler("Please Enter Email & Password", 400));
  }
  // Find user in database

  let user = await User.findOne({ email });
  // Check if user exists
  if (!user) {
    user = await User.create({
      name,
      email,
      password,
      university: "University of Engineering and Technology, Lahore",
      avatar: {
        public_id: "public id",
        url: photoUrl,
      },
    });
  }
  sendToken(user, 200, res);
};

//logout User
exports.logout = catchAsyncError(async (req, res, next) => {
  res.cookie("token", null, {
    expires: new Date(Date.now()),
    httpOnly: true,
  });
  res.status(200).json({
    success: true,
    message: "Logged Out",
  });
});

//Get user Details
exports.getUserDetails = catchAsyncError(async (req, res, next) => {
  const user = await User.findById(req.user.id);
  res.status(200).json({
    success: true,
    user,
  });
});

// Forgot Password

exports.forgotPassword = catchAsyncError(async (req, res, next) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) {
    return next(new ErrorHandler("User not found", 404));
  }

  // Get ResetPassword Token
  const resetToken = user.getResetPasswordToken();

  await user.save({ validateBeforeSave: false });
  const frontendUrl=req.headers.origin;
  const resetPasswordUrl = `${frontendUrl}/password/reset/${resetToken}`; // ${req.protocol}: only when you host this website on the server

  const message = `Your password reset token is :- \n\n ${resetPasswordUrl} \n\nIf you have not requested this email then, please ignore it.`;

  try {
    await sendEmail({
      email: user.email,
      subject: `CampusLink Password Recovery`,
      message,
    });

    res.status(200).json({
      success: true,
      message: `Email sent to ${user.email} successfully`,
    });
  } catch (error) {
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save({ validateBeforeSave: false });

    return next(new ErrorHandler(error.message, 500));
  }
});

// Reset Password
exports.resetPassword = catchAsyncError(async (req, res, next) => {
  // Creating token hash
  const resetPasswordToken = crypto
    .createHash("sha256")
    .update(req.params.token)
    .digest("hex");

  const user = await User.findOne({
    resetPasswordToken,
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!user) {
    return next(
      new ErrorHandler(
        "Reset Password Token is invalid or has been expired",
        400
      )
    );
  }

  if (req.body.password !== req.body.confirmPassword) {
    return next(new ErrorHandler("Passwords do not match", 400));
  }

  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;

  await user.save();

  sendToken(user, 200, res);
});

// Fetch All Users

exports.getAllUsers = catchAsyncError(async (req, res, next) => {
  const users = await User.find();

  res.status(200).json({
    success: true,
    users,
  });
});

// Fetch All Users By Role




//Get user Details
exports.GetUserDetails=catchAsyncError(async(req,res,next)=>{
  
  const user =await User.findById(req.user._id);

  res.status(200).json({
    success: true,
    user,
  });
});

// Update User Profile
exports.updateUser = catchAsyncError(async (req, res, next) => {
  // Construct update data
  const data = { ...req.body }; // Spread allowed fields from req.body

  // Handle password update
  if (req.body.password) {
    // Hash the new password
    const salt = await bcrypt.genSalt(10);
    data.password = await bcrypt.hash(req.body.password, salt);
  }

  // Handle avatar update (if provided)
  if (req.filesUploaded && req.filesUploaded.length > 0) {
    data.avatar = {
      public_id: req.filesUploaded[0].public_id,
      url: req.filesUploaded[0].url,
    };
  }

  // Update user
  const user = await User.findByIdAndUpdate(req.user._id, data, {
    new: true,
    runValidators: true, // Enforce validation
  });

  if (!user) {
    return next(new ErrorHandler("User not found", 404));
  }

  res.status(200).json({
    success: true,
    user,
  });
});
