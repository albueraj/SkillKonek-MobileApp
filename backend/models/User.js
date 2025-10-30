const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  contact: {
    type: String,
    required: true,
  },
  otherContact: {
    type: String,
  },
  address: {
    type: String,
    required: true,
  },
  birthdate: {
    type: Date,
    required: true,
  },
  ownerImage: {
    type: String,
  },
  idImages: [
    {
      type: String,
    },
  ],
  role: {
    type: String,
    enum: ['Service Provider', 'Community Member'],
    required: true,
  },
  // Service Provider specific fields
  services: [
    {
      name: String,
      rate: String,
      description: String,
    },
  ],
  isOnline: {
    type: Boolean,
    default: false,
  },
  newRequests: {
    type: Number,
    default: 0,
  },
  certificates: [
    {
      type: String,
    },
  ],
  employmentStatus: {
    type: String,
    enum: ['yes', 'no'],
  },
  occupation: {
    type: String,
  },
});

module.exports = mongoose.model('User', UserSchema);