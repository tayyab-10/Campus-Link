const mongoose = require("mongoose");

const socialMediaSchema = new mongoose.Schema({
  name: {
    type: String,
    // required: true,
  },
  url: {
    type: String,
    // required: true,
  },
});

const SocietySchema = new mongoose.Schema({
  PresidentName: {
    type: String,
    required: true,
  },
  Societyname: {
    type: String,
    required: true,
    trim: true,
    maxLength: [20, "Name cannot exceed 20 characters"],
    minLength: [3, "Name should have more than 3 characters"],
  },

  email: {
    type: String,
    required: true,
    unique: true,
    match: [/\S+@\S+\.\S+/, "is invalid"], // Ensures email format
    lowercase: true,
    trim: true,
  },

  picture: {
    public_id: {
      type: String,
    },
    url: {
      type: String,
      required: true,
    }
  },

  description: {
    type: String,
    default: "",
  },

  social_links: [socialMediaSchema],

  university:{
    type:String,
    lowercase: true,
    trim: true,
    required:true
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

const Society = mongoose.model("Society", SocietySchema);

module.exports = Society;
