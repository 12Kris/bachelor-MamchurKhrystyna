const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  savedJobs: {
    type: [String],
    default: [],
  },
  resumeText: { type: String, default: '' },
  resumeEmbedding: { type: [Number], default: [] },
  resumeOriginalName: { type: String, default: '' },
  resumeSkills: { type: [String], default: [] },
  resumeRole: { type: String, default: '' },
  resumeUploadedAt: { type: Date, default: null },
  resumeFile: { type: Buffer, default: null },
  resumeFileMimeType: { type: String, default: '' },
});

module.exports = mongoose.model('User', userSchema);
