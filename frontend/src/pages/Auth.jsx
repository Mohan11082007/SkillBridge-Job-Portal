import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Auth({ mode }) {
  const { login, register } = useAuth(); const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "candidate" });
  const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault(); setError(""); setBusy(true);
    try { const u = mode === "login" ? await login(form.email, form.password) : await register(form); navigate(u.role === "candidate" ? "/dashboard" : "/dashboard"); }
    catch (err) { setError(err.response?.data?.message || "Something went wrong. Please try again."); }
    finally { setBusy(false); }
  }
  return (
    <main className="auth-wrap">
      <aside className="auth-story">
        <div className="auth-story-inner">
          <Link className="auth-brand" to="/"><span>✦</span> skillbridge.</Link>
          <div className="auth-story-copy"><span className="eyebrow">A WORLD OF POSSIBILITY</span><h1>Make your<br />next move<br /><em>your best one.</em></h1><p>Bring your ambition. We'll help you find the opportunity.</p></div>
          <div className="auth-story-bottom"><span>✦</span><p>Every great career has a beginning.<br /><b>Let yours start here.</b></p></div>
          <div className="auth-decoration auth-decoration-one" /><div className="auth-decoration auth-decoration-two" />
        </div>
      </aside>
      <section className="auth-form-side">
        <form className="form-card" onSubmit={submit}>
          <span className="eyebrow">{mode === "login" ? "WELCOME BACK" : "JOIN THE COMMUNITY"}</span>
          <h2>{mode === "login" ? "Good to see you." : "Create your account."}</h2>
          <p className="auth-intro">{mode === "login" ? "Sign in and pick up where your journey left off." : "A few details are all it takes to get started."}</p>
          {mode === "register" && <><label>Full name<input name="name" autoComplete="name" placeholder="Enter your full name" value={form.name} onChange={change} required /></label><label>I am joining as<select name="role" value={form.role} onChange={change}><option value="candidate">Candidate</option><option value="recruiter">Recruiter</option></select></label></>}
          <label>Email address<input type="email" name="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={change} required /></label>
          <label>Password<input type="password" name="password" autoComplete={mode === "login" ? "current-password" : "new-password"} placeholder="Enter your password" value={form.password} onChange={change} minLength="6" required /></label>
          {error && <p className="error">{error}</p>}
          <button className="btn btn-primary full" disabled={busy}>{busy ? "Please wait..." : mode === "login" ? "Sign in to SkillBridge  →" : "Create my account  →"}</button>
          <p className="auth-switch">{mode === "login" ? <>New to SkillBridge? <Link to="/register">Create an account</Link></> : <>Already have an account? <Link to="/login">Sign in</Link></>}</p>
          <div className="secure-note"><span>♧</span> Your information is kept secure.</div>
        </form>
      </section>
    </main>
  );
}
