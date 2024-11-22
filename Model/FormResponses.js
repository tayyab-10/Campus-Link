const mongoose = require('mongoose');

const FormResponseSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    formId: { type: mongoose.Schema.Types.ObjectId, ref: "Form", required: true }, // Link to the specific form
    societyId: { type: mongoose.Schema.Types.ObjectId, ref: "Society", required: true },
    responses: [
      {
        fieldName: { type: String, required: true }, // Name of the field from the form
        value: { type: mongoose.Schema.Types.Mixed, required: true } // Value entered by the user
      }
    ],
    submissionDate: { type: Date, default: Date.now },
    status: { type: String, enum: ["pending", "approved","rejected"], default: "pending" }, // Tracks if the response is submitted
  });
  
  module.exports = mongoose.model('UserFormResponse', FormResponseSchema);
  