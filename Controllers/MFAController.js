const User = require('../Model/userModel');
const sendToken = require('../utiles/jwtToken');



exports.verifyMFA = async (req, res, next) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    // const hashedOTP = crypto.createHash('sha256').update(otp).digest('hex');

    if (user.MFASecret !== otp || user.MFAExpires < Date.now()) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    user.isMFAEnabled = true;
    user.MFASecret = undefined;
    user.MFAExpires = undefined;
    await user.save();

    sendToken(user, 200, res)
  } catch (error) {
    next(error);
  }
};
