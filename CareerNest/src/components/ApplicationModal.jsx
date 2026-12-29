import { useState } from "react";
import { X, FileUp } from "lucide-react";
import { getApplications, saveApplications } from "../utils/storage";

export default function ApplicationModal({ job, onClose }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", resume: null });
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = e => {
    e.preventDefault();
    if (!form.resume) return setError("Please choose your resume PDF.");
    if (form.resume.size > 5 * 1024 * 1024) return setError("Resume must be smaller than 5 MB.");
    const apps = getApplications();
    if (apps.some(a => a.jobId === job.id && a.email.toLowerCase() === form.email.toLowerCase())) {
      return setError("You have already applied to this job with this email.");
    }
    const record = {
      id: Date.now(), jobId: job.id, jobTitle: job.title, company: job.company,
      name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim(),
      resumeName: form.resume.name, status: "Applied", date: new Date().toISOString()
    };
    saveApplications([record, ...apps]);
    setDone(true);
  };

  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <section className="application-modal" role="dialog" aria-modal="true" aria-labelledby="apply-title">
      <button className="modal-close" onClick={onClose} aria-label="Close"><X size={20}/></button>
      {done ? <div className="success-state"><div className="success-icon">✓</div><h2>Application submitted!</h2><p>Your application for <b>{job.title}</b> at {job.company} has been saved.</p><button className="primary-btn" onClick={onClose}>Done</button></div> :
      <>
        <span className="eyebrow">TAKE THE NEXT STEP</span><h2 id="apply-title">Apply for this role</h2><p className="modal-subtitle">{job.title} · {job.company}</p>
        <form onSubmit={submit} className="apply-form">
          <label>Full name<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Your full name"/></label>
          <label>Email address<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="you@example.com"/></label>
          <label>Phone number<input required type="tel" pattern="[0-9]{10}" value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} placeholder="10-digit mobile number"/></label>
          <label className="upload-label">Resume (PDF, max 5 MB)
            <span className="upload-box"><FileUp size={20}/><span>{form.resume ? form.resume.name : "Choose a PDF resume"}</span><input required type="file" accept=".pdf,application/pdf" onChange={e => {setForm({...form, resume:e.target.files[0] || null});setError("");}}/></span>
          </label>
          {error && <p className="form-error">{error}</p>}
          <button className="primary-btn" type="submit">Submit application <span>→</span></button>
        </form>
      </>}
    </section>
  </div>;
}