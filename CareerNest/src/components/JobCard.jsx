import { MapPin, BriefcaseBusiness, Clock3, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  return <article className="job-card">
    <div className="card-top">
      <div className={`company-logo logo-${job.id % 5}`}>{job.initials}</div>
      <span className="posted"><Clock3 size={13}/>{job.posted}</span>
    </div>
    <div className="company-name">{job.company}</div>
    <h3>{job.title}</h3>
    <div className="job-meta">
      <span><MapPin size={14}/>{job.location}</span>
      <span><BriefcaseBusiness size={14}/>{job.experience}</span>
    </div>
    <div className="tag-row">{job.skills.slice(0, 3).map(skill => <span className="skill-tag" key={skill}>{skill}</span>)}</div>
    <div className="card-bottom">
      <div><strong>{job.salaryLabel}</strong><small>{job.type} · {job.remote ? "Remote" : "On-site"}</small></div>
      <Link className="arrow-link" to={`/job/${job.id}`} aria-label={`View ${job.title}`}><ArrowUpRight size={19}/></Link>
    </div>
  </article>;
}