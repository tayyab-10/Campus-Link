const catchAsyncErrors = require("../Middleware/catchAsyncErrors");
const Form = require("../Model/FormModel");
const ErrorHandler = require("../utiles/Errorhandler");

// Create a form
const withTransaction = require("../utiles/withTransaction");
exports.createForm = catchAsyncErrors(async (req, res, next) => {
  await withTransaction(async (session) => {
    const {
      societyId,
      societyType,
      societyName,
      universityName,
      societybanner,
      socialLinks,
      description,
      fields,
      sessionOptions,
    } = req.body;

    const form = new Form({
      societyId,
      societyType,
      societyName,
      universityName,
      description,
      societybanner: societybanner?.url
        ? societybanner
        : {
            public_id: "default_form_banner",
            url: "https://res.cloudinary.com/dqxcbdiro/image/upload/v1/defaults/form_banner.png",
          },
      socialLinks,
      fields,
      sessionOptions,
    });

    const savedForm = await form.save({ session });

    res.status(201).json({
      success: true,
      formId: savedForm._id,
    });
  });
});

// Get form by ID
exports.getFormById = catchAsyncErrors(async (req, res, next) => {
  const form = await Form.findById(req.params.id);

  if (!form) {
    return next(new ErrorHandler("Form with this ID does not exist", 404));
  }

  res.status(200).json({
    success: true,
    form,
  });
});

// GET /api/form/society/:id
exports.getFormBySocietyId = catchAsyncErrors(async (req, res, next) => {
  const form = await Form.findOne({ societyId: req.params.id });

  if (!form) {
    return res.status(200).json({ success: true, form: null });
  }

  res.status(200).json({ success: true, form });
});

// Update form by ID
exports.updateFormById = catchAsyncErrors(async (req, res, next) => {
  await withTransaction(async (session) => {
    const formId = req.params.id;

    let form = await Form.findById(formId).session(session);
    if (!form) {
      return next(new ErrorHandler("Form not found", 404));
    }

    form = await Form.findByIdAndUpdate(formId, req.body, {
      new: true,
      runValidators: true,
      useFindAndModify: false,
      session
    });

    res.status(200).json({
      success: true,
      message: "Form updated successfully",
      form,
    });
  });
});

// Delete form by ID
exports.deleteFormById = catchAsyncErrors(async (req, res, next) => {
  await withTransaction(async (session) => {
    const form = await Form.findById(req.params.id).session(session);
    if (!form) {
      return next(new ErrorHandler("Form not found", 404));
    }

    await form.deleteOne({ session });

    res.status(200).json({
      success: true,
      message: "Form deleted successfully",
    });
  });
});

// Get all forms (for testing purposes)
exports.getAllForms = catchAsyncErrors(async (req, res, next) => {
  const forms = await Form.find();

  res.status(200).json({
    success: true,
    forms,
  });
});
