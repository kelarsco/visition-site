import { Link } from "react-router-dom";
import { Icon } from "../components/Icons.jsx";
import { agentBySlug } from "../data/agents.js";
import { useApp } from "../lib/store.js";
import { AgentAvatar, Empty, KindTag, PageHead, SampleNote } from "./ui.jsx";
import { ago, useSim } from "./sim.jsx";
import { CONFIG } from "../config.js";

export default function Overview() {
  const { user, addAgent } = useApp();
  const { events, approvals, tasks, resolve, running } = useSim();
  const first = user.name.split(" ")[0];
  const added = user.agents.map((a) => a.slug);
  const rec = user.workspace.recommended.filter((s) => !added.includes(s));
  const steps = [
    ["Workspace created", true, "/app"],
    ["Add your first agent", added.length > 0, "/app/browse"],
    ["Request a custom agent or workflow", user.requests.length > 0, "/app/builder"],
    ["Book a call with our team", false, null],
  ];

  return (
    <>
      <PageHead title={`Welcome, ${first}`} text={`${user.workspace.name} · ${user.profile.bizType} · ${user.profile.areas.join(", ")}`} />

      <div className="kpis">
        {[["Active agents", running.length, "bot"], ["Tasks today", tasks, "check"], ["Awaiting approval", approvals.length, "clock"], ["Open requests", user.requests.length, "inbox"]].map(([t, v, ic]) => (
          <div className="card kpi" key={t}><span className="ictile tint0"><Icon name={ic} size={18} /></span><small>{t}</small><strong>{v}</strong></div>
        ))}
      </div>
      {running.length > 0 && <SampleNote />}

      <div className="cols">
        <section className="card">
          <div className="card__h"><h2>Live activity</h2>{running.length > 0 && <span className="live">live</span>}</div>
          {events.length === 0 ? <Empty icon="bot" title="No agents running yet" text="Add an agent from the library to see its activity here."><Link className="btn btn--slate btn--sm" to="/app/browse">Browse agents</Link></Empty> : (
            <ul className="feed">{events.slice(0, 8).map((e) => <li key={e.id}><AgentAvatar slug={e.slug} size={16} /><div><p>{e.text}</p><small>{e.agent} · {ago(e.ts)}</small></div><KindTag kind={e.kind} /></li>)}</ul>
          )}
        </section>

        <div className="stack">
          <section className="card">
            <div className="card__h"><h2>Needs your approval</h2><span className="num">{approvals.length}</span></div>
            {approvals.length === 0 ? <p className="muted small">Nothing waiting. Agents hand you decisions here.</p> : (
              <ul className="appr">{approvals.slice(0, 4).map((a) => (
                <li key={a.id}><p>{a.text}</p><small>{a.agent}</small><div><button className="btn btn--slate btn--sm" onClick={() => resolve(a.id, true)}>Approve</button><button className="btn btn--ghost btn--sm" onClick={() => resolve(a.id, false)}>Dismiss</button></div></li>
              ))}</ul>
            )}
          </section>
          <section className="card">
            <div className="card__h"><h2>Getting started</h2></div>
            <ul className="todo">{steps.map(([t, ok, to]) => <li key={t} className={ok ? "ok" : ""}><span>{ok && <Icon name="check" size={12} stroke={3} />}</span>{to ? <Link to={to}>{t}</Link> : <a href={CONFIG.bookingUrl} target="_blank" rel="noopener">{t}</a>}</li>)}</ul>
          </section>
        </div>
      </div>

      <section className="card">
        <div className="card__h"><h2>Suggested for {user.profile.company}</h2><Link to="/app/browse" className="textlink">Browse all →</Link></div>
        {rec.length === 0 ? <p className="muted small">You've added all suggested agents.</p> : (
          <div className="mini3">{rec.slice(0, 3).map((s, i) => { const a = agentBySlug(s); return (
            <div className="minic" key={s}><AgentAvatar slug={s} i={i} /><div><b>{a.name}</b><p className="muted">{a.role}</p></div><button className="btn btn--ghost btn--sm" onClick={() => addAgent(s)}>Add</button></div>
          ); })}</div>
        )}
      </section>

      <section className="callout">
        <div><h2>Need something we don't list?</h2><p>Describe the task to our assistant. It drafts the agent, you review it, and our team replies with a custom quote.</p></div>
        <Link to="/app/builder" className="btn btn--mint">Describe your agent</Link>
      </section>
    </>
  );
}
