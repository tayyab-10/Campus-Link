const User = require('../Model/userModel');
const sendOTP = require('../utiles/email'); // We'll create this util
const crypto = require('crypto');

exports.enableMFA = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const hashedOTP = crypto.createHash('sha256').update(otp).digest('hex');

    user.MFASecret = hashedOTP;
    user.MFAExpires = Date.now() + 10 * 60 * 1000; // 10 minutes expiry
    await user.save();

    await sendOTP(user.email, otp);

    res.status(200).json({ message: 'OTP sent to your email' });
  } catch (error) {
    next(error);
  }
};

exports.verifyMFA = async (req, res, next) => {
  try {
    const { otp } = req.body;
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const hashedOTP = crypto.createHash('sha256').update(otp).digest('hex');

    if (user.MFASecret !== hashedOTP || user.MFAExpires < Date.now()) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    user.isMFAEnabled = true;
    user.MFASecret = undefined;
    user.MFAExpires = undefined;
    await user.save();

    res.status(200).json({ message: 'MFA enabled successfully' });
  } catch (error) {
    next(error);
  }
};
