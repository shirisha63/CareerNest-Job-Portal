import { useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { MapPin, BriefcaseBusiness, Wallet, Clock3, ArrowLeft, CheckCircle2 } from "lucide-react";
import jobs from "../data/jobs";
import ApplicationModal from "../components/ApplicationModal";

export default function JobDetails() {
  const { id } = useParams();
  const job = jobs.find(item => item.id === Number(id));
  const [showModal, setShowModal] = useState(false);
  if (!job) return <Navigate to="/not-found" replace/>;
  return <main className="detail-page">
    <Link to="/" className="back-link"><ArrowLeft size={16}/> Back to all jobs</Link>
    <div className="detail-layout">
      <article className="detail-main">
        <div className="detail-company"><div className={`company-logo logo-${job.id % 5}`}>{job.initials}</div><div><h1>{job.title}</h1><p>{job.company} <span>·</span> Posted {job.posted}</p></div></div>
        <div className="detail-facts"><span><MapPin/>{job.location}</span><span><BriefcaseBusiness/>{job.experience}</span><span><Wallet/>{job.salaryLabel}</span><span><Clock3/>{job.type}</span></div>
        <section className="detail-section"><h2>About the role</h2><p>{job.description}</p><p>We value curiosity, thoughtful collaboration and a commitment to continuous learning. You’ll have the opportunity to make a meaningful contribution while growing your skills with a supportive team.</p></section>
        <section className="detail-section"><h2>What you’ll bring</h2><ul className="check-list">{job.skills.map(s => <li key={s}><CheckCircle2 size={17}/>{s}</li>)}<li><CheckCircle2 size={17}/>Clear communication and problem-solving skills</li><li><CheckCircle2 size={17}/>A collaborative, learning-focused mindset</li></ul></section>
        <section className="detail-section"><h2>Work arrangement</h2><p>{job.remote ? "This role supports remote work." : `This role is based in ${job.location}.`} Employment type: {job.type}.</p></section>
      </article>
      <aside className="apply-panel"><span className="eyebrow">YOUR NEXT MOVE</span><h2>{job.salaryLabel}</h2><p className="muted">Estimated annual compensation</p><div className="panel-divider"></div><p className="panel-label">Job snapshot</p><p><b>Experience</b><span>{job.experience}</span></p><p><b>Work mode</b><span>{job.remote ? "Remote" : "On-site"}</span></p><p><b>Category</b><span>{job.category}</span></p><button className="primary-btn full-btn" onClick={() => setShowModal(true)}>Apply for this job <span>→</span></button><small>Your application is saved in this browser for this demo.</small></aside>
    </div>
    {showModal && <ApplicationModal job={job} onClose={() => setShowModal(false)}/>}
  </main>;
}