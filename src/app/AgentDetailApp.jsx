import { Link, Navigate, useParams } from "react-router-dom";
import { agentBySlug } from "../data/agents.js";
import { solutionBySlug } from "../data/solutions.js";
import { useApp } from "../lib/store.js";
import { AgentAvatar, KindTag, PageHead } from "./ui.jsx";
import { ago, useSim } from "./sim.jsx";

export default function AgentDetailApp() {
  const { slug } = useParams();
  const a = agentBySlug(slug);
  const { user, addAgent } = useApp();
  const { events } = useSim();
  if (!a) return <Navigate to="/app/browse" replace />;
  const mine = user.agents.find((x) => x.slug === slug);
  const sol = solutionBySlug(a.solution);
  const list = (t, items) => <section className="card"><div className="card__h"><h2>{t}</h2></div><ul className="ticklist">{items.map((i) => <li key={i}>{i}</li>)}</ul></section>;
  return (
    <>
      <PageHead title={a.name} text={a.job}>
        {mine ? <Link to={`/app/builder?agent=${slug}`} className="btn btn--slate btn--sm">Request live deployment</Link> : <button className="btn btn--slate btn--sm" onClick={() => addAgent(slug)}>Add to workspace</button>}
      </PageHead>
      <div className="chips" style={{ marginBottom: 20 }}><span className="tag tag--mint">{sol.name}</span>{a.tools.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
      <div className="cols">
        <div className="stack">{list("SOP it follows", a.sop)}{list("Inputs", a.inputs)}{list("Outputs", a.outputs)}</div>
        <div className="stack">
          {list("Permissions", a.permissions)}
          <section className="card card--amber"><div className="card__h"><h2>Escalates to you when</h2></div><ul className="ticklist">{a.escalation.map((i) => <li key={i}>{i}</li>)}</ul></section>
          <section className="card"><div className="card__h"><h2>Activity</h2><span className="note">{mine ? "Sample" : "Add agent to see"}</span></div>
            {mine ? <ul className="feed">{events.filter((e) => e.slug === slug).slice(0, 6).map((e) => <li key={e.id}><AgentAvatar slug={slug} size={16} /><div><p>{e.text}</p><small>{ago(e.ts)}</small></div><KindTag kind={e.kind} /></li>)}</ul> : <p className="muted small">Add this agent to your workspace to watch a sample run.</p>}
          </section>
        </div>
      </div>
    </>
  );
}
