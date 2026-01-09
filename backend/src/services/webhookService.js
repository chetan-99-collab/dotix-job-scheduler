const axios = require("axios");
const db = require("../config/db");

exports.triggerWebhook = async (jobId) => {
  const [rows] = await db.query("SELECT * FROM jobs WHERE id=?", [jobId]);

  if (rows.length === 0 || !rows[0].webhook_url) return;

  try {
    await axios.post(rows[0].webhook_url, {
      jobId: rows[0].id,
      status: rows[0].status,
      name: rows[0].name,
    });

    console.log("✅ Webhook triggered for job:", jobId);
  } catch (err) {
    console.error("❌ Webhook failed:", err.message);
  }
};
