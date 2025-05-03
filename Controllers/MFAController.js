const User = require('../Model/userModel');
const sendOTP = require('../utiles/email'); // We'll create this util
const crypto = require('crypto');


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
