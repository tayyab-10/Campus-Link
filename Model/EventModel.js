const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    societyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Society", // Reference to the Society model
      required: true,
    },
    eventType: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
      default: Date.now(),
    },
    time: {
      type: String,
      required: true,
    },
    location: {
      type: String,
    },
    description: {
      type: String,
    },
    guests: [
      {
        name: {
          type: String,
        },
        email: {
          type: String,
        },
        company: {
          type: String,
        },
        designation:{
          type: String,
        },
        picture: {
          public_id: {
              type: String,      
            },
            url: {
              type: String,
            },
        },
      },
    ],
    speakers: [
      {
        name: {
          type: String,
        },
        email: {
          type: String,
        },
        company: {
          type: String,
        },
        designation: {
          type: String,
        },
        picture: {
          public_id: {
              type: String,      
            },
            url: {
              type: String,
            },
        },
      },
    ],
    attendees: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User", // Reference to the User model
        },
        registerationDate: {
          type: Date,
          default: Date.now(),
        },
        status: {
          type: String,
          enum: ["registered", "attended", "cancelled"],
          default: "registered",
        },
      },
    ],
    feedback: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        feedbackDescription: {
          type: String,
        },
        rating: {
          type: Number,
          min: 1,
          max: 5,
        },
        date: {
          type: Date,
          default: Date.now(),
        },
      },
    ],
    paid: {
      type: Boolean,
      default: false,
    },
    paymentDetails: {
      transactionId: {
        type: String,
      },
      amount: {
        type: Number,
      },
      paymentDate: {
        type: Date,
      },
    },
    bankDetails: {
      bankName: {
        type: String,
      },
      accountNumber: {
        type: String,
      },
      accountHolderName: {
        type: String,
      },
    },
  },

  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);
