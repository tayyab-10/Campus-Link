const ErrorHandler = require("../utiles/Errorhandler");
const catchAsyncErrors = require("./catchAsyncErrors");
const Jwt = require("jsonwebtoken");
const user = require("../Model/userModel");

const extractToken = (req) => {
  if (req.cookies?.token) return req.cookies.token;

  const header = req.headers.authorization || req.headers.Authorization;
  if (header && typeof header === "string" && header.startsWith("Bearer ")) {
    return header.slice(7).trim();
  }

  return null;
};

exports.isAuthenticatedUser = (role) =>
  catchAsyncErrors(async (req, res, next) => {
    const token = extractToken(req);

    if (!token) {
      return next(
        new ErrorHandler("Please login to access this resource", 401)
      );
    }

    try {
      const decodedata = Jwt.verify(token, process.env.JWT_SECRET);
      req.user = await user.findById(decodedata.id);

      if (!req.user) {
        return next(
          new ErrorHandler("Please login to access this resource", 401)
        );
      }

      next();
    } catch (err) {
      return next(
        new ErrorHandler("Please login to access this resource", 401)
      );
    }
  });

exports.authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        new ErrorHandler(
          `Role: ${req.user.role} is not allowed to access this resource `,
          403
        )
      );
    }

    next();
  };
};
