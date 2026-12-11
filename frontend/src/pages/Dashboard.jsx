import { useEffect, useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function Metric({ icon, label, value, note, tone }) {
  return <article className={`metric-card ${tone || ""}`}><span className="metric-icon">{icon}</span><div><small>{label}</small><strong>{value}</strong><span>{note}</span></div></article>;
}
function CandidateDashboard() {
  const [applications,setApplications]=useState([]);
  const [profile,setProfile]=useState({name:"",phone:"",location:"",skills:"",experience:"",education:""});
  const [message,setMessage]=useState("");
  async function load(){const [a,p]=await Promise.all([api.get("/applications/mine"),api.get("/profile")]);setApplications(a.data.applications||[]);const u=p.data.user||{};setProfile({...u,skills:(u.skills||[]).join(", ")});}
  useEffect(()=>{load().catch(()=>setMessage("Could not load dashboard. Please try again."));},[]);
  async function save(e){e.preventDefault();try{await api.put("/profile",profile);setMessage("Profile updated successfully");}catch(e){setMessage(e.response?.data?.message||"Update failed");}}
  async function upload(e){if(!e.target.files?.[0])return;const fd=new FormData();fd.append("resume",e.target.files[0]);try{const r=await api.post("/profile/resume",fd,{headers:{"Content-Type":"multipart/form-data"}});setMessage(r.data.message);load();}catch(e){setMessage(e.response?.data?.message||"Upload failed");}}
  const reviewed=applications.filter(a=>a.status&&a.status!=="Applied").length;
  const pending=applications.filter(a=>a.status==="Applied"||!a.status).length;
  return <>
    <div className="dashboard-heading"><div><span className="eyebrow">CANDIDATE WORKSPACE</span><h2>Your career, in motion.</h2><p>Keep your profile sharp and stay on top of every opportunity.</p></div><span className="dashboard-date">✦ YOUR SPACE</span></div>
    <div className="metric-grid"><Metric icon="▤" label="TOTAL APPLICATIONS" value={applications.length} note="Your submitted applications" tone="metric-blue"/><Metric icon="◷" label="IN REVIEW" value={reviewed} note="Moving through the process" tone="metric-violet"/><Metric icon="↗" label="AWAITING RESPONSE" value={pending} note="Recently submitted" tone="metric-mint"/></div>
    <div className="dashboard-grid candidate-grid">
      <form className="panel profile-panel" onSubmit={save}><div className="panel-heading"><div><span className="panel-kicker">YOUR DETAILS</span><h3>Profile information</h3></div><span className="panel-symbol">✎</span></div><p className="panel-subtitle">Help recruiters understand what makes you a great fit.</p>
        <div className="profile-fields">{["name","phone","location","skills","experience","education"].map(k=><label key={k}>{k[0].toUpperCase()+k.slice(1)}<input value={profile[k]||""} placeholder={`Add your ${k}`} onChange={e=>setProfile({...profile,[k]:e.target.value})}/></label>)}</div>
        <div className="profile-actions"><button className="btn btn-primary">Save changes ↗</button><label className="upload-control">↑ Upload resume<input type="file" accept=".pdf,.doc,.docx" onChange={upload}/></label></div>
        {profile.resumeUrl&&<a className="resume-link" href={profile.resumeUrl} target="_blank" rel="noreferrer">View uploaded resume ↗</a>}
      </form>
      <section className="panel applications-panel"><div className="panel-heading"><div><span className="panel-kicker">YOUR ACTIVITY</span><h3>Application tracker</h3></div><span className="panel-symbol">⌁</span></div><p className="panel-subtitle">A clear view of where things stand.</p>
        {applications.length ? applications.map(a=><article className="application-row" key={a._id}><div className="application-logo">{(a.job?.company||"S").charAt(0).toUpperCase()}</div><div className="application-info"><b>{a.job?.title||"Job removed"}</b><small>{a.job?.company||"Company"} · {new Date(a.createdAt).toLocaleDateString()}</small></div><span className={`status-pill status-${(a.status||"applied").toLowerCase().replace(/\s+/g,"-")}`}>{a.status||"Applied"}</span></article>):<div className="empty-state"><span>⌁</span><b>Your next opportunity starts here.</b><p>You haven't applied to any jobs yet. Explore open roles and make your move.</p><a href="/jobs">Explore jobs ↗</a></div>}
      </section>
    </div>
    {message&&<p className="notice">{message}</p>}
  </>;
}
function RecruiterDashboard() {
  const [jobs,setJobs]=useState([]);const [apps,setApps]=useState([]);const [message,setMessage]=useState("");
  const emptyForm={title:'',company:'',location:'',description:'',skills:'',experience:'',salary:'',employmentType:'Full-time'};
  const [form,setForm]=useState(emptyForm);
  const [editingId,setEditingId]=useState(null);
  async function load(){const [j,a]=await Promise.all([api.get("/jobs/mine"),api.get("/applications/recruiter/all")]);setJobs(j.data.jobs||[]);setApps(a.data.applications||[]);}
  useEffect(()=>{load().catch(()=>setMessage("Could not load recruiter dashboard"));},[]);
  async function create(e){e.preventDefault();try{if(editingId){await api.put(`/jobs/${editingId}`,form);setMessage('Job updated successfully');setEditingId(null);}else{await api.post('/jobs',form);setMessage('Job posted successfully');}setForm(emptyForm);await load();}catch(e){setMessage(e.response?.data?.message||'Could not save job');}}
  function editJob(job){setEditingId(job._id);setForm({title:job.title||'',company:job.company||'',location:job.location||'',description:job.description||'',skills:(job.skills||[]).join(', '),experience:job.experience||'',salary:job.salary||'',employmentType:job.employmentType||'Full-time'});window.scrollTo({top:0,behavior:'smooth'});}
  function cancelEdit(){setEditingId(null);setForm(emptyForm);}
  async function status(id,value){try{await api.patch(`/applications/${id}/status`,{status:value});setMessage("Application status updated");load();}catch(e){setMessage(e.response?.data?.message||"Update failed");}}
  async function remove(id){if(!confirm("Delete this job?"))return;try{await api.delete(`/jobs/${id}`);load();}catch(e){setMessage(e.response?.data?.message||"Could not delete job");}}
  return <>
    <div className="dashboard-heading"><div><span className="eyebrow">RECRUITER WORKSPACE</span><h2>Build your next great team.</h2><p>Publish opportunities and manage the people who apply.</p></div><span className="dashboard-date">✦ YOUR SPACE</span></div>
    <div className="metric-grid"><Metric icon="▣" label="ACTIVE JOB POSTS" value={jobs.length} note="Opportunities you've shared" tone="metric-blue"/><Metric icon="♙" label="APPLICATIONS" value={apps.length} note="Candidates in your pipeline" tone="metric-violet"/><Metric icon="✧" label="SHORTLISTED" value={apps.filter(a=>a.status==="Shortlisted").length} note="Potential great matches" tone="metric-mint"/></div>
    <div className="dashboard-grid recruiter-grid"><form className="panel" onSubmit={create}><div className="panel-heading"><div><span className="panel-kicker">{editingId?"UPDATE AN OPPORTUNITY":"CREATE AN OPPORTUNITY"}</span><h3>{editingId?"Edit job posting":"Post a new role"}</h3></div><span className="panel-symbol">＋</span></div><p className="panel-subtitle">Share the details candidates need to apply.</p>
      <div className="profile-fields">{["title","company","location","experience","salary","skills"].map(k=><label key={k}>{k[0].toUpperCase()+k.slice(1)}<input value={form[k]} placeholder={`Enter ${k}`} onChange={e=>setForm({...form,[k]:e.target.value})} required={["title","company","location"].includes(k)}/></label>)}</div>
      <label className="full-field">Description<textarea rows="5" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} required placeholder="Describe the role, responsibilities and ideal candidate..."/></label>
      <label className="full-field">Employment type<select value={form.employmentType} onChange={e=>setForm({...form,employmentType:e.target.value})}><option>Full-time</option><option>Part-time</option><option>Internship</option><option>Contract</option></select></label>
      <div className="profile-actions"><button className="btn btn-primary">{editingId?"Save job changes ↗":"Publish opportunity ↗"}</button>{editingId&&<button type="button" className="btn btn-glass" onClick={cancelEdit}>Cancel edit</button>}</div>
    </form>
    <section className="panel"><div className="panel-heading"><div><span className="panel-kicker">YOUR OPENINGS</span><h3>Job postings</h3></div><span className="panel-symbol">▤</span></div>{jobs.length?jobs.map(j=><article className="application-row" key={j._id}><div className="application-logo">{(j.company||"S").charAt(0).toUpperCase()}</div><div className="application-info"><b>{j.title}</b><small>{j.company} · {j.location}</small></div><div className="job-manage-actions"><button type="button" className="text-action" onClick={()=>editJob(j)}>Edit</button><button type="button" className="text-action" onClick={()=>remove(j._id)}>Delete</button></div></article>):<p className="muted">No jobs posted yet. Your new roles will appear here.</p>}</section></div>
    <section className="panel recruiter-apps"><div className="panel-heading"><div><span className="panel-kicker">TALENT PIPELINE</span><h3>Applications received</h3></div><span className="panel-symbol">♙</span></div>{apps.length?apps.map(a=><article className="recruiter-application" key={a._id}><div><b>{a.candidate?.name||"Candidate"} — {a.job?.title||"Role"}</b><small>{a.candidate?.email} · Skills: {(a.candidate?.skills||[]).join(", ")||"Not provided"}</small>{a.candidate?.resumeUrl&&<a href={a.candidate.resumeUrl} target="_blank" rel="noreferrer">View resume ↗</a>}</div><select value={a.status} onChange={e=>status(a._id,e.target.value)}><option>Applied</option><option>Under Review</option><option>Shortlisted</option><option>Rejected</option><option>Hired</option></select></article>):<p className="muted">Applications will appear here when candidates apply.</p>}</section>
    {message&&<p className="notice">{message}</p>}
  </>;
}
export default function Dashboard(){const {user}=useAuth();return <main className="section dashboard-section">{user?.role==="recruiter"||user?.role==="admin"?<RecruiterDashboard/>:<CandidateDashboard/>}</main>;}
