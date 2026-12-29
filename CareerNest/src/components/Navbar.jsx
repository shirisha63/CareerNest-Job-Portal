import { Link, NavLink } from "react-router-dom";
import { BriefcaseBusiness } from "lucide-react";

export default function Navbar() {
  return <header className="navbar">
    <Link to="/" className="brand"><span className="brand-mark"><BriefcaseBusiness size={20}/></span><span>career<span className="brand-accent">nest</span></span></Link>
    <nav className="nav-links">
      <NavLink to="/" end>Find Jobs</NavLink>
      <NavLink to="/applications">My Applications</NavLink>
    </nav>
    <a className="nav-cta" href="#jobs" onClick={() => { if (location.pathname !== "/") location.href = "/#jobs"; }}>Explore jobs <span>↗</span></a>
  </header>;
}