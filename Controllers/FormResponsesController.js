const catchAsyncErrors = require("../Middleware/catchAsyncErrors");
const FormResponses = require("../Model/FormResponses");
const ErrorHandler = require("../utiles/Errorhandler");

// Save a user response form

exports.saveUserResponse = catchAsyncErrors(async (req, res, next) => {
  const { responses } = req.body;

  const { formId } = req.params;
  const userId = req.user._id;
  console.log("The responses are:", responses);
  const form = new FormResponses({
    userId,
    formId,
    responses,
  });

  const savedForm = await form.save();

  res.status(200).json({
    message: `User response has been saved successfully`,
    form: savedForm,
  });
});

// Fetch a user response form

exports.fetchUserResponse = catchAsyncErrors(async (req, res, next) => {
  const userId = req.user._id;

  const forms = await FormResponses.find({ userId }).populate("formId");

  if (!forms) {
    return next(new ErrorHandler("No form exists for this user", 404));
  }

  res.status(200).json({
    message: `All user responses have been fetched successfully`,
    forms,
  });
});

// Approve/Reject a user response

exports.processUserResponse = catchAsyncErrors(async (req, res, next) => {
  await withTransaction(async (session) => {
    const { userId, formId } = req.params;
    const { status } = req.body;
    const form = await FormResponses.findOne({ userId, formId }).session(session);

  if (!form) {
    console.error("Form not found for userId:", userId, "and formId:", formId);
    return next(new ErrorHandler("Form with this ID does not exist", 404));
  }

  form.status = status;
  console.log("Updated form status to:", status);
  console.log("Saving form:", form);

  try {
    await form.save();
     res.status(200).json({
      message: `User response has been ${status} successfully`,
      form,
    });
  } catch (error) {
    console.error("Error saving form:", error);
    return next(new ErrorHandler("Failed to save form status", 500));
  }
});
});


// Fetch All Users Responses By Form Id

exports.fetchAllUsersResponses = catchAsyncErrors(async (req, res, next) => {
  const { formId } = req.params;

  const forms = await FormResponses.find({ formId });

  if (!forms) {
    return next(new ErrorHandler("No responses found for this form", 404));
  }

  res.status(200).json({
    message: `All responses for ${formId} fetched successfully`,
    forms,
  });
});

exports.GetallUserResponses = catchAsyncErrors(async (req, res, next) => {
  const forms = await FormResponses.find();

  if (!forms) {
    return next(new ErrorHandler("No responses found for this form", 404));
  }

  res.status(200).json({
    message: `All responses fetched successfully`,
    forms,
  });
});
