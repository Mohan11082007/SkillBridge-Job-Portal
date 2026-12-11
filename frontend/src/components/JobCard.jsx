import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  const description = job.description || "";
  const initials = (job.company || "S").trim().charAt(0).toUpperCase();
  return (
    <article className="job-card">
      <div className="job-card-heading">
        <span className="job-company-mark">{initials}</span>
        <span className="tag">{job.employmentType || "Opportunity"}</span>
      </div>
      <div className="job-top">
        <div><h3>{job.title}</h3><p className="muted">{job.company} <span>·</span> {job.location}</p></div>
      </div>
      <p>{description.slice(0, 155)}{description.length > 155 ? "…" : ""}</p>
      <div className="tags">{(job.skills || []).slice(0, 5).map(skill => <span key={skill}>{skill}</span>)}</div>
      <div className="job-bottom">
        <span className="muted">{job.salary || "Salary not disclosed"}</span>
        <Link className="btn btn-primary" to={`/jobs/${job._id}`}>View details <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  );
}
