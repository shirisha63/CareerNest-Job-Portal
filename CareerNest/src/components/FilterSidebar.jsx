import { SlidersHorizontal } from "lucide-react";

export default function FilterSidebar({ filters, setFilters }) {
  const update = (key, value) => setFilters(old => ({ ...old, [key]: value }));
  const reset = () => setFilters({ workMode: "Any", experience: "Any", type: "Any", salary: "Any" });
  return <aside className="filters">
    <div className="filter-heading"><h3><SlidersHorizontal size={17}/> Filters</h3><button onClick={reset}>Clear all</button></div>
    <div className="filter-group"><h4>Work mode</h4>
      {["Any", "Remote", "On-site"].map(v => <label className="radio-row" key={v}><input type="radio" name="workMode" checked={filters.workMode === v} onChange={() => update("workMode", v)}/>{v}</label>)}
    </div>
    <div className="filter-group"><h4>Experience</h4>
      <select value={filters.experience} onChange={e => update("experience", e.target.value)}>
        <option>Any</option><option>Fresher</option><option>1–2 years</option><option>2–4 years</option>
      </select>
    </div>
    <div className="filter-group"><h4>Job type</h4>
      <select value={filters.type} onChange={e => update("type", e.target.value)}>
        <option>Any</option><option>Full-time</option><option>Internship</option><option>Contract</option>
      </select>
    </div>
    <div className="filter-group"><h4>Minimum salary</h4>
      <select value={filters.salary} onChange={e => update("salary", e.target.value)}>
        <option value="Any">Any salary</option><option value="3">₹3 LPA+</option><option value="5">₹5 LPA+</option><option value="8">₹8 LPA+</option><option value="10">₹10 LPA+</option>
      </select>
    </div>
  </aside>;
}