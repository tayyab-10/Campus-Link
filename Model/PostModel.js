const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userName: { type: String, required: true },
  userAvatar: {
    public_id: { type: String, required: true },
    url: { type: String, required: true }
  },
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const shareSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  sharedAt: { type: Date, default: Date.now }
});

const likeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  userName: { type: String, required: true },
  userAvatar: {
    public_id: { type: String, required: true },
    url: { type: String, required: true }
  },
  likedAt: { type: Date, default: Date.now }
});

const postSchema = new mongoose.Schema({
  societyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Society', // Reference to the Society model
    required: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference to the User model
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  // New: Array of pictures (each with public_id and url)
  pictures: [
    {
      public_id: { type: String, required: true },
      url: { type: String, required: true }
    }
  ],
  // New: Array of threads (each with public_id and url)
  threads: [
    {
      public_id: { type: String, required: true },
      url: { type: String, required: true }
    }
  ],
  likes: [likeSchema],
  comments: [commentSchema],
  shares: [shareSchema],
  dateOfCreation: {
    type: Date,
    default: Date.now,
  },
}, { timestamps: true });


module.exports = mongoose.model('Post', postSchema);
