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



const sendToken = (user, statusCode, res, customMaxAgeMs) => {
   
    const token = user.getJWTToken();
  
    // 2️⃣ Determine cookie expiration
    //    If `customMaxAgeMs` is provided, use that; otherwise use COOKIE_EXPIRE (in days)
    const maxAge = customMaxAgeMs != null
      ? customMaxAgeMs
      : process.env.COOKIE_EXPIRE * 24 * 60 * 60 * 1000;
  
    // 3️⃣ Cookie options
    const options = {
      expires: new Date(Date.now() + maxAge),
      httpOnly: true,
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge,  // ensure browsers also honor it
    };
  
    console.log('Setting cookie with token:', token);
  
    // 4️⃣ Send the cookie plus JSON payload
    res
      .status(statusCode)
      .cookie('token', token, options)
      .json({
        success: true,
        token,
        user
      });
  };
  
  module.exports = sendToken;
  
