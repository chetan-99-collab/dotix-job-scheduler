const API_BASE = "http://localhost:5000";

export async function fetchJobs(params?: string) {
  const res = await fetch(`${API_BASE}/jobs${params || ""}`);
  return res.json();
}

export async function createJob(jobData: any) {
  const res = await fetch(`${API_BASE}/jobs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(jobData),
  });
  return res.json();
}

export async function runJob(jobId: number) {
  const res = await fetch(`${API_BASE}/run-job/${jobId}`, {
    method: "POST",
  });
  return res.json();
}

export async function fetchJobById(id: number) {
  const res = await fetch(`${API_BASE}/jobs/${id}`);
  return res.json();
}
