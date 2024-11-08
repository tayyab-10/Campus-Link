const catchAsyncErrors = require("../Middleware/catchAsyncErrors");
const Form = require("../Model/FormModel");
const FormResponses = require("../Model/FormResponses");
const ErrorHandler = require("../utiles/Errorhandler");

// Save a user response form

exports.saveUserResponse = catchAsyncErrors(async (req, res, next) => {
  const { responses } = req.body;
  const {formId}=req.params
  const userId = req.user._id;

  const form = new FormResponses({
    userId,
    formId,
    responses,
  });

  const savedForm = await form.save();

  res.status(200).json({
    success: true,
    form: savedForm,
  });
});

// Fetch a user response form

exports.fetchUserResponse = catchAsyncErrors(async (req, res, next) => {
  const { userId, formId } = req.params;

  const form = await FormResponses.findOne({ userId, formId });

  if (!form) {
    return next(new ErrorHandler("Form with this ID does not exist", 404));
  }

  res.status(200).json({
    success: true,
    form,
  });
});


// Fetch a user response form

// exports.fetchUserResponse = catchAsyncErrors(async (req, res, next) => {
//     const { userId, formId } = req.params;
  
//     const form = await FormResponses.findOne({ userId, formId });
  
//     if (!form) {
//       return next(new ErrorHandler("Form with this ID does not exist", 404));
//     }
  
//     res.status(200).json({
//       success: true,
//       form,
//     });
//   });
  
