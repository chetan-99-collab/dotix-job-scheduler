const db = require("../config/db");
const webhookService = require("./webhookService");

exports.createJob = async (name, webhook_url) => {
  const [result] = await db.query(
    "INSERT INTO jobs (name, webhook_url) VALUES (?, ?)",
    [name, webhook_url]
  );

  return { id: result.insertId, name, status: "PENDING" };
};

exports.getJobs = async () => {
  const [rows] = await db.query("SELECT * FROM jobs ORDER BY created_at DESC");
  return rows;
};

exports.runJob = async (jobId) => {
  await db.query("UPDATE jobs SET status='RUNNING' WHERE id=?", [jobId]);

  // simulate background job
  setTimeout(async () => {
    await db.query("UPDATE jobs SET status='COMPLETED' WHERE id=?", [jobId]);
    webhookService.triggerWebhook(jobId);
  }, 5000);
};
