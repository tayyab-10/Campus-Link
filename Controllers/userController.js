const ErrorHandler = require("../utiles/Errorhandler");
const catchAsyncError = require("../Middleware/catchAsyncErrors");
const User = require("../Model/userModel");
const bcrypt = require("bcryptjs");
const sendToken = require("../utiles/jwtToken");
const sendEmail = require("../utiles/email");
const crypto = require("crypto");
const generateOTP = require("../utiles/generateOTP"); 
const SecurityLog = require('../Model/SecurityLog');
const geoip = require('geoip-lite');


exports.registerUser = catchAsyncError(async (req, res, next) => {
  const { name, email, password, university } = req.body;

  // Check for existing user
  const foundUser = await User.findOne({ email });
  if (foundUser) {
    return res.status(400).json({ message: "User exists" });
  }

  // Handle avatar safely
  const avatar = req.filesUploaded?.avatar || {
    public_id: "default_avatar",
    url: "https://res.cloudinary.com/your-cloud/image/upload/v123/default_avatar.png"
  };

//   const universityCard = req.filesUploaded?.universityIdCard;

//    if (!universityCard) {
//     return res.status(400).json({ message: "University ID card is required" });
//   }
 
//   const ocrText = await extractTextFromImage(universityCard.url);

// const universityName = extractUniversityName(ocrText);

// if (!universityName) {
//   return res.status(400).json({ message: "Unable to extract university name from ID card" });
// }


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
  const ipAddress = req.ip || req.connection.remoteAddress;
  const userAgent = req.headers['user-agent'];
  const geo = geoip.lookup(ipAddress) || {};

  // Validate input
  if (!email || !password) {
    await SecurityLog.create({
      eventType: 'login_attempt',
      severity: 'medium',
      email,
      ipAddress,
      userAgent,
      description: 'Login attempt with missing credentials',
      service: 'authentication',
      statusCode: 400,
      metadata: {
        missingFields: !email ? 'email' : 'password'
      }
    });
    return next(new ErrorHandler("Please enter email & password", 400));
  }

  const user = await User.findOne({ email }).select("+password");
  
  // User not found case
  if (!user) {
    await SecurityLog.create({
      eventType: 'login_failure',
      severity: 'medium',
      email,
      ipAddress,
      userAgent,
      location: {
        country: geo.country,
        region: geo.region,
        city: geo.city
      },
      description: `Failed login attempt - Invalid email`,
      service: 'authentication',
      statusCode: 401,
      metadata: {
        reason: 'Email not found'
      }
    });
    return next(new ErrorHandler("Invalid email or password", 401));
  }

  // Check password
  const isMatched = await bcrypt.compare(password, user.password);
  if (!isMatched) {
    await SecurityLog.create({
      eventType: 'login_failure',
      severity: 'medium',
      user: user._id,
      username: user.name,
      email: user.email,
      userRole: user.role,
      ipAddress,
      userAgent,
      location: {
        country: geo.country,
        region: geo.region,
        city: geo.city
      },
      description: `Failed login - Incorrect password`,
      service: 'authentication',
      statusCode: 401,
      metadata: {
        failedAttempts: user.failedAttempts,
        accountStatus: user.status
      }
    });

    user.failedAttempts = (user.failedAttempts || 0) + 1;
    

    if (user.failedAttempts >= 10) {
      user.status = 'locked';
      await SecurityLog.create({
        eventType: 'account_lockout',
        severity: 'high',
        user: user._id,
        username: user.name,
        email: user.email,
        ipAddress,
        description: `Account locked due to multiple failed attempts`,
        service: 'authentication',
        metadata: {
          attempts: user.failedAttempts,
          lockDuration: '30 minutes'
        }
      });
      return next(new ErrorHandler("Account locked due to multiple failed attempts. Try again later.", 403));
    }
    
    await user.save({ validateBeforeSave: false });
    return next(new ErrorHandler("Invalid email or password", 401));
  }

  if (user.failedAttempts > 0) {
    user.failedAttempts = 0;
    await user.save({ validateBeforeSave: false });
  }

  if (user.isMFAEnabled) {
    const otp = generateOTP();
    user.MFASecret = otp;
    user.MFAExpires = Date.now() + 10 * 60 * 1000; // 10 mins
    
    await user.save({ validateBeforeSave: false });

    await SecurityLog.create({
      eventType: 'mfa_initiated',
      severity: 'info',
      user: user._id,
      username: user.name,
      email: user.email,
      ipAddress,
      description: `MFA code generated and sent to ${user.email}`,
      service: 'authentication',
      metadata: {
        mfaMethod: 'email',
        expiry: user.MFAExpires
      }
    });

    await sendEmail({
      email: user.email,
      subject: "Your CampusLink Login OTP",
       html: `<h1>Your OTP is ${otp}</h1><p>This OTP is valid for 10 minutes.</p>` 
    });

    return res.status(200).json({
      success: true,
      isMFAEnabled: true,
      message: `OTP sent to ${user.email}`
    });
  }

  await SecurityLog.create({
    eventType: 'login_success',
    severity: 'info',
    user: user._id,
    username: user.name,
    email: user.email,
    userRole: user.role,
    ipAddress,
    userAgent,
    location: {
      country: geo.country,
      region: geo.region,
      city: geo.city
    },
    description: `Successful login`,
    service: 'authentication',
    statusCode: 200
  });

  return sendToken(user, 200, res);

});

// SignIn Using Google

exports.signInUsingGoogle = async (req, res, next) => {
  const { email, name, password, photoUrl, university } = req.body;

  if (!email || !password || !name || !photoUrl) {
    return next(new ErrorHandler("Incomplete Google user data", 400));
  }

  let user = await User.findOne({ email });

  if (user) {
    return sendToken(user, 200, res);
  }

  user = await User.create({
    name,
    email,
    password,
    university,
    avatar: {
      public_id: "public id", 
      url: photoUrl,
    },
  });

  sendToken(user, 200, res);
};
//logout User
exports.logout = catchAsyncError(async (req, res, next) => {
  const { getCookieOptions } = require("../utiles/jwtToken");
  const clearOpts = {
    ...getCookieOptions(0),
    expires: new Date(Date.now()),
    maxAge: 0,
  };
  res.cookie("token", null, clearOpts);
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
    return res.status(400).json({
      success: false,
      message: "Reset Password Token is invalid or has been expired"
    });
  }

  if (req.body.password !== req.body.confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "Passwords do not match"
    });
  }

  // Set new password (will be hashed by userModel pre-save hook)
  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;

  await user.save();

  sendToken(user, 200, res);

  // Also return a message in the response
  res.status(200).json({
    success: true,
    message: "Password has been reset successfully",
    user
  });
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

exports.updateUser = catchAsyncError(async (req, res, next) => {
  // Construct update data
  const data = { ...req.body }; 

  if (req.body.password) {
    // Hash the new password
    const salt = await bcrypt.genSalt(10);
    data.password = await bcrypt.hash(req.body.password, salt);
  }

  if (req.filesUploaded && req.filesUploaded.length > 0) {
    data.avatar = {
      public_id: req.filesUploaded.public_id,
      url: req.filesUploaded.url,
    };
  }

  const user = await User.findByIdAndUpdate(req.user._id, data, {
    new: true,
    runValidators: true, 
  });

  if (!user) {
    return next(new ErrorHandler("User not found", 404));
  }

  res.status(200).json({
    success: true,
    user,
  });
});

// Get notification preference
exports.getNotificationPreference = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('isNotificationsEnabled');
    res.status(200).json({ success: true, isNotificationsEnabled: user.isNotificationsEnabled });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get notification preference' });
  }
};

// Update notification preference
exports.updateNotificationPreference = async (req, res) => {
  try {
    const { isNotificationsEnabled } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { isNotificationsEnabled },
      { new: true }
    );
    res.status(200).json({ success: true, message: 'Notification preference updated', isNotificationsEnabled: user.isNotificationsEnabled });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update notification preference' });
  }
};
exports.contactSupport = catchAsyncError(async (req, res, next) => {
  const { name, email, subject, message } = req.body;

  // Validate required fields
  if (!name || !email || !subject || !message) {
    return next(new ErrorHandler("All fields are required", 400));
  }

  // Format the HTML message with sender information
  const formattedMessage = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6;">
      <h2 style="color: #2563eb;">New Support Request</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Subject:</strong> ${subject}</p>
      <p><strong>Message:</strong></p>
      <div style="background-color: #f9fafb; padding: 15px; border-radius: 5px; margin-top: 10px;">
        ${message.replace(/\n/g, '<br>')}
      </div>
    </div>
  `;

  // Send email to support
  await sendEmail({
    email: "tu.haider138@gmail.com", // Support email address
    subject: `Support Request: ${subject}`,
    html: formattedMessage,
    message: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\nMessage:\n${message}` // Plain text fallback
  });

  // Send success response
  res.status(200).json({
    success: true,
    message: "Your message has been sent to our support team. We'll get back to you soon."
  });
});

exports.updateUserUniversity = catchAsyncError(async (req, res, next) => {
  const { university } = req.body;
  if (!university) {
    return next(new ErrorHandler("University name is required", 400));
  }

  const user = await User.findByIdAndUpdate(req.user._id, { university }, { new: true });

  if (!user) {
    return next(new ErrorHandler("User not found", 404));
  }

  res.status(200).json({
    success: true,
    user,
  });
});
