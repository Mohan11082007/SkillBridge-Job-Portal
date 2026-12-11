import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
export default function JobDetails() {
  const { id } = useParams(); const { user } = useAuth(); const [job,setJob]=useState(null); const [coverLetter,setCoverLetter]=useState(""); const [message,setMessage]=useState("");
  useEffect(()=>{api.get(`/jobs/${id}`).then(r=>setJob(r.data.job)).catch(()=>setMessage("Job not found"));},[id]);
  async function apply(){try{const r=await api.post(`/applications/${id}`,{coverLetter});setMessage(r.data.message);}catch(e){setMessage(e.response?.data?.message||"Could not apply");}}
  if(!job)return <main className="section">{message||"Loading..."}</main>;
  return <main className="section narrow"><Link to="/jobs" className="muted">← Back to jobs</Link><div className="detail-card"><span className="tag">{job.employmentType}</span><h2>{job.title}</h2><h3>{job.company}</h3><p className="muted">{job.location} · {job.salary||"Salary not disclosed"}</p><div className="tags">{job.skills?.map(s=><span key={s}>{s}</span>)}</div><hr/><h3>About the role</h3><p className="description">{job.description}</p><p><b>Experience:</b> {job.experience||"Not specified"}</p>
    {user?.role==="candidate" ? <div className="apply-box"><label>Cover letter (optional)<textarea rows="4" value={coverLetter} onChange={e=>setCoverLetter(e.target.value)} placeholder="Tell the recruiter why you are a good fit..."/></label><button className="btn btn-primary" onClick={apply}>Apply for this job</button></div> : !user ? <Link className="btn btn-primary" to="/login">Login to apply</Link> : <p className="muted">Recruiter accounts cannot apply for jobs.</p>}
    {message&&<p className="notice">{message}</p>}</div></main>;
}
