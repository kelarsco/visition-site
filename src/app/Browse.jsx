import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../components/Icons.jsx";
import { AGENTS } from "../data/agents.js";
import { SOLUTIONS } from "../data/solutions.js";
import { useApp } from "../lib/store.js";
import { AgentAvatar, PageHead } from "./ui.jsx";

export default function Browse() {
  const { user, addAgent } = useApp();
  const [dept, setDept] = useState("all");
  const [q, setQ] = useState("");
  const have = user.agents.map((a) => a.slug);
  const list = AGENTS.filter((a) => (dept === "all" || a.solution === dept) && (a.name + a.role + a.job).toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHead title="Browse agents" text="Add agents from our library to your workspace. Anything not here can be built for you.">
        <Link to="/app/builder" className="btn btn--ghost btn--sm"><Icon name="sparkles" size={15} />Request custom</Link>
      </PageHead>
      <div className="filters">
        <div className="seg seg--wrap">
          <button className={dept === "all" ? "on" : ""} onClick={() => setDept("all")}>All</button>
          {SOLUTIONS.map((s) => <button key={s.slug} className={dept === s.slug ? "on" : ""} onClick={() => setDept(s.slug)}>{s.name}</button>)}
        </div>
        <input className="search" placeholder="Search agents" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search agents" />
      </div>
      <div className="grid3">
        {list.map((a, i) => (
          <article className="card agc" key={a.slug}>
            <AgentAvatar slug={a.slug} i={i} />
            <h3>{a.name}</h3>
            <p className="muted">{a.role}</p>
            <small className="faint">{SOLUTIONS.find((s) => s.slug === a.solution)?.name}</small>
            <div className="agc__act">
              {have.includes(a.slug) ? <span className="tag tag--mint">Added</span> : <button className="btn btn--slate btn--sm" onClick={() => addAgent(a.slug)}>Add to workspace</button>}
              <Link to={`/app/agents/${a.slug}`} className="textlink">Details →</Link>
            </div>
          </article>
        ))}
      </div>
      {list.length === 0 && <p className="muted">No agents match. <Link to="/app/builder" className="textlink">Request one →</Link></p>}
    </>
  );
}
