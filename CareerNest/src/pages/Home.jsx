import { useMemo, useState } from "react";
import { Search, Sparkles, BriefcaseBusiness, Users, Building2 } from "lucide-react";
import jobs from "../data/jobs";
import JobCard from "../components/JobCard";
import FilterSidebar from "../components/FilterSidebar";

export default function Home() {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({ workMode: "Any", experience: "Any", type: "Any", salary: "Any" });
  const filtered = useMemo(() => jobs.filter(job => {
    const q = search.trim().toLowerCase();
    const textMatch = !q || [job.title, job.company, job.location, ...job.skills].some(x => x.toLowerCase().includes(q));
    return textMatch &&
      (filters.workMode === "Any" || (filters.workMode === "Remote" ? job.remote : !job.remote)) &&
      (filters.experience === "Any" || job.experience === filters.experience) &&
      (filters.type === "Any" || job.type === filters.type) &&
      (filters.salary === "Any" || job.salary >= Number(filters.salary));
  }), [search, filters]);

  return <>
    <main>
      <section className="hero">
        <div className="hero-orb orb-one"></div><div className="hero-orb orb-two"></div>
        <div className="hero-content">
          <div className="hero-badge"><Sparkles size={14}/> YOUR NEXT CHAPTER STARTS HERE</div>
          <h1>Find work that<br/><span>moves you forward.</span></h1>
          <p className="hero-copy">Discover meaningful opportunities from teams building what’s next.</p>
          <form className="search-bar" onSubmit={e => {e.preventDefault();document.getElementById("jobs")?.scrollIntoView({behavior:"smooth"});}}>
            <Search size={20}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Job title, skill, or company..."/><button type="submit">Search jobs <span>→</span></button>
          </form>
          <div className="hero-hint">Popular searches: <button onClick={() => setSearch("React")}>React</button><button onClick={() => setSearch("Java")}>Java</button><button onClick={() => setSearch("Data")}>Data</button></div>
        </div>
        <div className="hero-stats">
          <div><BriefcaseBusiness/><strong>1,200+</strong><span>Open roles</span></div>
          <div><Building2/><strong>350+</strong><span>Companies</span></div>
          <div><Users/><strong>8k+</strong><span>Career matches</span></div>
        </div>
      </section>
      <section className="jobs-section" id="jobs">
        <div className="section-intro"><div><span className="eyebrow">HANDPICKED FOR YOU</span><h2>Explore opportunities<span>.</span></h2><p>Find a role that fits your skills, goals and way of working.</p></div><span className="result-count">{filtered.length} jobs found</span></div>
        <div className="listing-layout">
          <FilterSidebar filters={filters} setFilters={setFilters}/>
          <div className="results-area">
            <div className="results-top"><span>Showing <b>{filtered.length}</b> opportunities</span><span className="sort-label">Curated listings</span></div>
            {filtered.length ? <div className="job-grid">{filtered.map(job => <JobCard key={job.id} job={job}/>)}</div> :
              <div className="empty-state"><div>⌕</div><h3>No matching jobs yet</h3><p>Try a different keyword or clear some filters.</p><button onClick={() => {setSearch("");setFilters({workMode:"Any",experience:"Any",type:"Any",salary:"Any"});}}>Reset search</button></div>}
          </div>
        </div>
      </section>
    </main>
    <footer className="footer"><LinkBrand/><span>Thoughtful work. Better futures.</span><span>© 2026 CareerNest</span></footer>
  </>;
}
function LinkBrand(){return <a className="brand footer-brand" href="/"><span className="brand-mark"><BriefcaseBusiness size={18}/></span><span>career<span className="brand-accent">nest</span></span></a>;}