import { useState } from "react";
import { Link } from "react-router-dom";
import { FileText, BriefcaseBusiness, Trash2, ArrowUpRight } from "lucide-react";
import { getApplications, saveApplications } from "../utils/storage";

const statuses = ["Applied", "Under Review", "Shortlisted", "Rejected"];
export default function Applications() {
  const [apps, setApps] = useState(getApplications);
  const [filter, setFilter] = useState("All");
  const update = (id, status) => { const next = apps.map(a => a.id === id ? {...a, status} : a); setApps(next); saveApplications(next); };
  const remove = id => { if (!confirm("Remove this application from your tracker?")) return; const next = apps.filter(a => a.id !== id); setApps(next); saveApplications(next); };
  const visible = filter === "All" ? apps : apps.filter(a => a.status === filter);
  return <main className="applications-page">
    <div className="application-header"><span className="eyebrow">KEEP YOUR SEARCH ON TRACK</span><h1>My applications<span>.</span></h1><p>Every opportunity, all in one place.</p></div>
    <div className="tracker-summary"><div><strong>{apps.length}</strong><span>Total applications</span></div><div><strong>{apps.filter(a => a.status === "Under Review").length}</strong><span>Under review</span></div><div><strong>{apps.filter(a => a.status === "Shortlisted").length}</strong><span>Shortlisted</span></div></div>
    <div className="tracker-toolbar"><h2>Application tracker</h2><select value={filter} onChange={e => setFilter(e.target.value)}>{["All", ...statuses].map(s => <option key={s}>{s}</option>)}</select></div>
    {visible.length ? <div className="application-list">{visible.map(app => <article className="application-row" key={app.id}>
      <div className="application-icon"><FileText size={21}/></div><div className="application-info"><h3>{app.jobTitle}</h3><p>{app.company} <span>·</span> {new Date(app.date).toLocaleDateString()}</p><small>{app.resumeName}</small></div>
      <div className="application-actions"><span className={`status-pill status-${app.status.toLowerCase().replaceAll(" ","-")}`}>{app.status}</span><select aria-label="Update application status" value={app.status} onChange={e => update(app.id,e.target.value)}>{statuses.map(s => <option key={s}>{s}</option>)}</select><button className="icon-button danger" onClick={() => remove(app.id)} aria-label="Delete application"><Trash2 size={17}/></button></div>
    </article>)}</div> : <div className="empty-state tracker-empty"><div><BriefcaseBusiness size={27}/></div><h3>{apps.length ? "No applications in this category" : "Your next opportunity is waiting"}</h3><p>{apps.length ? "Choose another status filter to see your applications." : "When you apply for a role, it will appear here."}</p><Link to="/" className="primary-btn">Explore jobs <ArrowUpRight size={17}/></Link></div>}
    <p className="tracker-note">Demo note: status changes are manual and saved locally in your browser.</p>
  </main>;
}