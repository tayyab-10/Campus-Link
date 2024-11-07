const ErrorHandler = require("../utiles/Errorhandler");
const catchAsyncErrors = require("./catchAsyncErrors");
const Jwt = require("jsonwebtoken");
const user = require("../Model/userModel");

<<<<<<< HEAD
exports.isAuthenticatedUser=catchAsyncErrors( async(req,res,next)=>{  //it gets the id of the user 
  const {token}=req.cookies;  //we have dowloaded the cookie-parcer to get the token
=======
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
>>>>>>> e48a486235770e9ef7de22d27b5c26e2c6fb6b9d

  if(!token){
      return next(new ErrorHandler("PLease login to access this resource",401));
  }

  const decodedata=Jwt.verify(token,process.env.JWT_SECRET);

  req.user =await user.findById(decodedata.id)
  next(); 
})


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
