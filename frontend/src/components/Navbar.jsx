import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  function handleLogout() { logout(); navigate("/"); }
  return (
    <header className="nav">
      <Link className="brand" to="/" aria-label="SkillBridge home"><span className="brand-mark">✦</span>skillbridge<span className="brand-period">.</span></Link>
      <nav aria-label="Main navigation">
        <Link to="/jobs">Find jobs</Link>
        {user && <Link to="/dashboard">Dashboard</Link>}
        {user ? <><span className="welcome">Hi, {user.name?.split(" ")[0]}</span><button className="btn btn-nav-outline" type="button" onClick={handleLogout}>Log out ↗</button></> :
          <><Link to="/login">Log in</Link><Link className="btn btn-nav-primary" to="/register">Get started <span>↗</span></Link></>}
      </nav>
    </header>
  );
}
