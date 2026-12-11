import { Link } from "react-router-dom";

const highlights = [
  { icon: "✦", title: "Discover your path", text: "Explore roles that match your skills and ambitions." },
  { icon: "⌁", title: "Make real connections", text: "Meet teams looking for the strengths you bring." },
  { icon: "↗", title: "Track your progress", text: "Keep every application and next step in one place." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT CHAPTER STARTS HERE</span>
            <h1>Find work that<br /><em>moves you forward.</em></h1>
            <p>Great opportunities start with a connection. Discover meaningful roles, show what makes you unique, and take your next confident step.</p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/jobs">Explore opportunities <span aria-hidden="true">↗</span></Link>
              <Link className="btn btn-glass" to="/register">Create an account</Link>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack"><span>M</span><span>S</span><span>A</span><span>+</span></div>
              <div><strong>Your next move starts here</strong><small>One place for talent and opportunity</small></div>
            </div>
          </div>
          <div className="hero-visual" aria-label="SkillBridge opportunity dashboard preview">
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
            <div className="preview-window">
              <div className="preview-top"><div className="preview-brand"><span>✦</span> skillbridge</div><div className="preview-dots"><i /><i /><i /></div></div>
              <div className="preview-content">
                <div className="preview-greeting"><div><small>YOUR CAREER SPACE</small><h3>Good things are<br />within reach.</h3></div><div className="preview-spark">✧</div></div>
                <div className="preview-stats"><div><small>PROFILE STRENGTH</small><b>92%</b><span className="mini-progress"><i /></span></div><div><small>NEW MATCHES</small><b>18 <small>this week</small></b><span className="mini-pills"><i /><i /><i /></span></div></div>
                <div className="preview-list-head"><b>Recommended for you</b><span>View all ↗</span></div>
                <div className="preview-job"><span className="company-mark mark-blue">N</span><div><b>Product Designer</b><small>Northstar Studio · Remote</small></div><span className="preview-match">96% match</span></div>
                <div className="preview-job"><span className="company-mark mark-violet">A</span><div><b>Frontend Developer</b><small>Arc Labs · Hybrid</small></div><span className="preview-match">91% match</span></div>
              </div>
            </div>
            <div className="floating-note"><span>✦</span><div><b>New opportunity</b><small>A great match is waiting</small></div></div>
            <div className="floating-check">✓</div>
          </div>
        </div>
        <div className="hero-bottom-line"><span>BUILT FOR YOUR NEXT STEP</span><span>DISCOVER · CONNECT · GROW</span></div>
      </section>
      <main className="section home-section">
        <div className="section-heading"><div><span className="eyebrow">A BETTER WAY TO MOVE FORWARD</span><h2>Your next opportunity,<br /><em>made simpler.</em></h2></div><p>Everything you need to move from searching to your next big step — thoughtfully brought together.</p></div>
        <div className="feature-grid">
          {highlights.map((item, i) => <article className={`feature feature-${i + 1}`} key={item.title}><span className="feature-icon">{item.icon}</span><span className="feature-number">0{i + 1} / THE JOURNEY</span><h3>{item.title}</h3><p>{item.text}</p><span className="feature-arrow">↗</span></article>)}
        </div>
        <div className="closing-cta"><div><span className="eyebrow">READY WHEN YOU ARE</span><h2>Your next chapter is waiting.</h2><p>Take the first step and explore what is possible.</p></div><Link className="btn btn-primary" to="/jobs">Find your opportunity ↗</Link></div>
      </main>
    </>
  );
}
