const jobService = require("../services/jobService");

exports.createJob = async (req, res) => {
  try {
    const { name, webhook_url } = req.body;
    const job = await jobService.createJob(name, webhook_url);
    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getJobs = async (req, res) => {
  try {
    const jobs = await jobService.getJobs();
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.runJob = async (req, res) => {
  try {
    const { id } = req.params;
    await jobService.runJob(id);
    res.json({ message: "Job started" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
