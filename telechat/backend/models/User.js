const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: {
      type: String,
      required: true,
    },
    plan: {
      type: String,
      enum: ['free', 'plus', 'pro'],
      default: 'free',
    },
    preferences: {
      theme: { type: String, enum: ['light', 'dark'], default: 'dark' },
      language: { type: String, default: 'English' },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
