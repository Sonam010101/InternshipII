const Application = require("../models/Application");

// Apply Job
exports.applyJob = async (req, res) => {
  try {
    const application = await Application.create({
      jobId: req.body.jobId,
      userId: req.body.userId,
      resume: req.file ? req.file.path : "" // optional file
    });

    res.json(application);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get Applications
exports.getApplications = async (req, res) => {
  try {
    const apps = await Application.find();
    res.json(apps);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};