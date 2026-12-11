import { useEffect, useState } from "react";
import api from "../services/api";
import JobCard from "../components/JobCard";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [filters, setFilters] = useState({ search: "", location: "", skill: "", experience: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function load(e) {
    if (e) e.preventDefault();
    setLoading(true);
    try {
      const params = Object.fromEntries(
        Object.entries(filters).filter(([, value]) => value.trim())
      );
      const { data } = await api.get("/jobs", { params });
      setJobs(data.jobs || []);
      setError("");
    } catch {
      setError("Could not load jobs. Please check that the backend is running and try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  function updateFilter(e) {
    setFilters(current => ({ ...current, [e.target.name]: e.target.value }));
  }

  return (
    <main className="section jobs-section">
      <div className="jobs-heading"><div><span className="eyebrow">CAREER OPPORTUNITIES</span><h2>Find a role that fits you.</h2><p className="muted">Search openings and discover where your skills can take you.</p></div><div className="jobs-heading-mark">✦<small>YOUR NEXT<br/>CHAPTER</small></div></div>
      <form className="filters" onSubmit={load}>
        <input name="search" aria-label="Job title or keyword" placeholder="Job title or keyword" value={filters.search} onChange={updateFilter} />
        <input name="location" aria-label="Location" placeholder="Location" value={filters.location} onChange={updateFilter} />
        <input name="skill" aria-label="Skill" placeholder="Skill" value={filters.skill} onChange={updateFilter} />
        <input name="experience" aria-label="Experience" placeholder="Experience" value={filters.experience} onChange={updateFilter} />
        <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? "Searching…" : "Search jobs"}</button>
      </form>
      {error && <p className="error">{error}</p>}
      {!error && <p className="muted">{loading ? "Finding opportunities…" : `${jobs.length} ${jobs.length === 1 ? "opportunity" : "opportunities"} found`}</p>}
      <div className="job-grid">
        {jobs.map(job => <JobCard key={job._id} job={job} />)}
      </div>
      {!loading && !jobs.length && !error && <p className="muted">No jobs found yet. Try another keyword or check back soon.</p>}
    </main>
  );
}
