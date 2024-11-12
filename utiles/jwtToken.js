// // Create Token and saving in cookie
// const sendToken = (user, statusCode, res) => {
//     const token = user.getJWTToken();
  
//     // Options for cookie
//     const options = {
//       expires: new Date(
//         Date.now() + process.env.COOKIE_EXPIRE * 24 * 60 * 60 * 1000
//       ),
//       httpOnly: true,
//       sameSite: "None",
//     };
  
//     res.status(statusCode).cookie("token", token).json({
//       success: true,
//       token
//     });
// };
  
// module.exports = sendToken;


// Create Token and save it in a cookie
const sendToken = (user, statusCode, res) => {
  const token = user.getJWTToken();

  // Options for cookie
  console.log(process.env.COOKIE_EXPIRE)
  const options = {
      expires: new Date(
          Date.now() + process.env.COOKIE_EXPIRE * 24 * 60 * 60 * 1000
      ),
      httpOnly: true,           // Ensures the cookie is only accessible by the web server
      sameSite: "none", // Use "lax" in development to avoid strict cross-site issues
      secure: process.env.NODE_ENV === "production",  // Ensures cookie is sent over HTTPS in production
  };

  res.status(statusCode).cookie("token", token, options).json({
      success: true,
      token,
      user
  });
};

module.exports = sendToken;
