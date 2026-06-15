const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  jobId: String,
  userId: String,
  resume: String
});

module.exports = mongoose.model("Application", applicationSchema);