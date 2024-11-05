const ErrorHandler = require("../utiles/Errorhandler");
const catchAsyncErrors = require("./catchAsyncErrors");
const Jwt = require("jsonwebtoken");
const user = require("../Model/userModel");

exports.isAuthenticatedUser = (userRole) =>
  catchAsyncErrors(async (req, res, next) => {
    console.log(req.cookies);
    //it gets the id of the user
    const { token } = req.cookies; //we have dowloaded the cookie-parcer to get the token
    if (!token) {
      return next(
        new ErrorHandler("PLease login to access this resource", 401)
      );
    }

    const decodedata = Jwt.verify(token, process.env.JWT_SECRET);

    const foundUser = await user.findById(decodedata.id);
    // if (userRole) {
    //   if (userRole !== foundUser.role) {
    //     return next(
    //       new ErrorHandler(
    //         `Role: ${foundUser.role} is not allowed to access this resouce `,
    //         403
    //       )
    //     );
    //   }
    // }
    req.user = foundUser;
    next();
  });

exports.authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      //include checks if the given role found in the user if it is equal then it return true
      return next(
        new ErrorHandler(
          `Role: ${req.user.role} is not allowed to access this resouce `,
          403
        )
      );
    }

    next();
  };
};
