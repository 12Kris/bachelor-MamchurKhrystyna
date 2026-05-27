const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  jobId:       { type: String, required: true, unique: true },
  title:       String,
  company:     String,
  type:        String,
  location:    String,
  salary:      String,
  description: String,
  url:         String,
  source:      String,
  updated:     String,

  workMode:       String,
  employmentType: String,
  seniority:      String,
  category:       String,
  skills:         { type: [String], default: [] },
  languages:      { type: [{ name: String, level: String }], default: [] },
  salaryMin:      Number,
  salaryMax:      Number,
  salaryCurrency: String,
  preview:        String,
  postedAt:       String,

  embedding:      { type: [Number], default: [] },
});

module.exports = mongoose.model('Job', jobSchema);
