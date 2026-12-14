import { Link } from "react-router-dom";
import { Icon } from "../components/Icons.jsx";
import { agentBySlug } from "../data/agents.js";
import { useApp } from "../lib/store.js";
import { AgentAvatar, Empty, KindTag, PageHead, SampleNote } from "./ui.jsx";
import { ago, useSim } from "./sim.jsx";

export default function MyAgents() {
  const { user, setAgentStatus, removeAgent } = useApp();
  const { events } = useSim();
  return (
    <>
      <PageHead title="My agents" text="Agents in your workspace. Pause, resume or remove them, and watch what they do.">
        <Link to="/app/browse" className="btn btn--slate btn--sm"><Icon name="plus" size={15} stroke={2.4} />Add agent</Link>
      </PageHead>
      {user.agents.length === 0 ? (
        <div className="card"><Empty icon="bot" title="No agents yet" text="Add one from the library, or ask for a custom agent."><div className="actions" style={{ justifyContent: "center" }}><Link to="/app/browse" className="btn btn--slate btn--sm">Browse agents</Link><Link to="/app/builder" className="btn btn--ghost btn--sm">Request custom</Link></div></Empty></div>
      ) : (
        <>
          <SampleNote>Sample mode: these agents run on example data. To run one on your real systems, request a live deployment and our team will quote it.</SampleNote>
          <div className="alist">
            {user.agents.map((x, i) => {
              const a = agentBySlug(x.slug); const mine = events.filter((e) => e.slug === x.slug); const last = mine[0];
              return (
                <article className="card arow" key={x.slug}>
                  <AgentAvatar slug={x.slug} i={i} />
                  <div className="arow__main">
                    <h3><Link to={`/app/agents/${x.slug}`}>{a.name}</Link></h3>
                    <p className="muted">{a.role}</p>
                    <small className="faint">{last ? `${last.text} · ${ago(last.ts)}` : x.status === "paused" ? "Paused" : "Starting…"}</small>
                  </div>
                  <div className="arow__stat"><small>Tasks (sample)</small><b>{x.status === "running" ? 18 + mine.length : mine.length}</b></div>
                  <span className={`tag ${x.status === "running" ? "tag--mint" : "tag--amber"}`}>{x.status === "running" ? "Running · sample" : "Paused"}</span>
                  <div className="arow__act">
                    <button className="iconbtn" title={x.status === "running" ? "Pause" : "Resume"} onClick={() => setAgentStatus(x.slug, x.status === "running" ? "paused" : "running")}><Icon name={x.status === "running" ? "pause" : "play"} size={16} /></button>
                    <Link className="btn btn--ghost btn--sm" to={`/app/builder?agent=${x.slug}`}>Request live</Link>
                    <button className="iconbtn" title="Remove" onClick={() => removeAgent(x.slug)}><Icon name="trash" size={16} /></button>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}

