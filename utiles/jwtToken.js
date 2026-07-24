const getCookieOptions = (maxAge) => {
  const isProd = process.env.NODE_ENV === "production";

  return {
    expires: new Date(Date.now() + maxAge),
    maxAge,
    httpOnly: true,
    path: "/",
    // Cross-site SPA (e.g. campus-link.app) → API (*.onrender.com) needs None+Secure.
    sameSite: isProd ? "none" : "lax",
    secure: isProd,
    // Helps Chrome accept third-party cookies under CHIPS when supported.
    ...(isProd ? { partitioned: true } : {}),
  };
};

const sendToken = (user, statusCode, res, customMaxAgeMs) => {
  const token = user.getJWTToken();

  const expireDays = Number(process.env.COOKIE_EXPIRE) || 5;
  const maxAge =
    customMaxAgeMs != null
      ? customMaxAgeMs
      : expireDays * 24 * 60 * 60 * 1000;

  const options = getCookieOptions(maxAge);

  res
    .status(statusCode)
    .cookie("token", token, options)
    .json({
      success: true,
      token,
      user,
    });
};

module.exports = sendToken;
module.exports.getCookieOptions = getCookieOptions;
