const mongoose = require('mongoose');

const fieldSchema = new mongoose.Schema({
  fieldName: { 
    type: String, 
    required: true 
  },
  fieldLabel: {
    type: String, 
    required: true 
  },
  fieldType: { 
    type: String, 
    required: true 
  },
  required: {
    type: Boolean, 
    default: false 
  },
  options: {
    type: [String], // Array of strings for radio field options
    default: [], // Default to empty array to avoid undefined
  },
});

const formSchema = new mongoose.Schema({
  societyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Society",  
    required: true,
    unique: true,
  },
  societyType: {
    type: String,
    required: true 
  },
  societyName: {
    type: String,
  },
  universityName: { 
    type: String, 
    required: true 
  },
  description: {
    type: String,
  },
  societybanner: {
    public_id: {
      type: String,
    },
    url: {
      type: String,
      required: true,
    }
  },
  socialLinks: {
    type: [String],
    validate: {
      validator: function (v) {
        return v.every(link => /^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i.test(link));
      },
      message: props => `${props.value} is not a valid URL!`,
    },
  },
  fields: [fieldSchema],
  sessionOptions: {
    type: [String],
    required: true, 
    default: [] 
  }
});

module.exports = mongoose.model('Form', formSchema);