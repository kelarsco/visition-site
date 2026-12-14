import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Icon, AGENT_ICON, SOLUTION_ICON } from "./Icons.jsx";
import { Media } from "./Ui.jsx";
import { agentBySlug } from "../data/agents.js";

/* ---------- Hero: live agent console (sample data) ---------- */
export function HeroConsole() {
  const rows = [
    ["09:42", <>Load 48213 delivered, <b>POD missing</b></>, "check", "POD Collector"],
    ["09:43", <>Requested POD from driver on <b>WhatsApp</b></>, "action", "POD Collector"],
    ["11:05", <>BOL #, consignee, signature <b>verified</b></>, "done", "Document Processor"],
    ["11:06", <>Charges matched to <b>rate con</b></>, "done", "Invoice Auditor"],
    ["11:06", <><b>Invoice draft</b> ready for approval</>, "human", "Billing team"],
  ];
  return (
    <div className="hc" aria-label="Example of agents working through one load">
      <div className="hc__win">
        <div className="hc__head">
          <span className="hc__dots"><i /><i /><i /></span>
          <b>Load 48213</b><span className="faint">· Dallas → Atlanta</span>
          <span className="hc__live">3 agents active</span>
        </div>
        <ul className="hc__feed">
          {rows.map(([t, txt, k, who], i) => (
            <li key={i} style={{ "--i": i }}>
              <time>{t}</time>
              <div><p>{txt}</p><small>{who}</small></div>
              <em className={`tag ${k === "human" ? "tag--amber" : "tag--mint"}`}>{k === "human" ? "needs you" : k}</em>
            </li>
          ))}
        </ul>
      </div>
      <div className="hc__stats">
        <div><small>Tasks completed today</small><strong>128</strong></div>
        <div><small>Waiting for approval</small><strong>4</strong></div>
        <div><small>Escalated</small><strong>2</strong></div>
      </div>
      <span className="note hc__note">Product preview · sample data</span>
    </div>
  );
}

/* ---------- Interactive POD workflow (used on Home and Workflows) ---------- */
export const POD_STEPS = [
  { t: "Delivery completed", d: "Trigger from the TMS or delivery status.", kind: "trigger", tool: "TMS", log: "load 48213 · status = delivered" },
  { t: "Check document records", d: "Find the shipment's BOL and expected POD.", kind: "agent", tool: "Document storage", log: "BOL found · POD expected" },
  { t: "Identify missing documents", d: "Determine whether the POD has been received.", kind: "decision", tool: "Agent rule", log: "POD received? → no" },
  { t: "Contact the driver", d: "Send a follow-up through the approved communication channel.", kind: "agent", tool: "WhatsApp", log: "message sent to driver · retry in 2 h" },
  { t: "Process submitted POD", d: "Extract information and compare against the BOL.", kind: "agent", tool: "Document Processor", log: "BOL # ✓ consignee ✓ signature ✓" },
  { t: "Flag discrepancies", d: "Send incomplete or inconsistent records for human review.", kind: "human", tool: "Approvals", log: "page 2 missing → sent to ops review" },
  { t: "Update records and notify billing", d: "Once approved, update the existing system and alert billing.", kind: "agent", tool: "TMS · Email", log: "record updated · billing notified" },
];
const KIND = { trigger: "Trigger", agent: "Agent action", decision: "Decision", human: "Human approval" };

export function WorkflowDemo({ autoplay = true }) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(autoplay);
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % POD_STEPS.length), 2600);
    return () => clearInterval(t);
  }, [auto]);
  const s = POD_STEPS[i];
  return (
    <div className="wf">
      <ol className="wf__steps">
        {POD_STEPS.map((st, n) => (
          <li key={st.t}>
            <button className={`wf__step ${n === i ? "is-on" : ""} ${n < i ? "is-done" : ""} wf__step--${st.kind}`} onClick={() => { setI(n); setAuto(false); }} aria-current={n === i}>
              <span className="wf__n">{String(n + 1).padStart(2, "0")}</span>
              <span className="wf__t">{st.t}</span>
              <span className="wf__k">{KIND[st.kind]}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="wf__panel">
        <div className="wf__top"><span className="note">POD collection workflow · example SOP</span><span className={`tag ${s.kind === "human" ? "tag--amber" : "tag--mint"}`}>{KIND[s.kind]}</span></div>
        <h3 className="h3">{String(i + 1).padStart(2, "0")}. {s.t}</h3>
        <p className="muted">{s.d}</p>
        <div className="wf__meta"><div><small>Tool</small><b>{s.tool}</b></div><div><small>Agent</small><b>{s.kind === "human" ? "Your team" : i === 4 ? "Document Processor" : "POD Collector"}</b></div></div>
        <code className="wf__log">&gt; {s.log}</code>
        <div className="wf__bar"><i style={{ width: `${((i + 1) / POD_STEPS.length) * 100}%` }} /></div>
        <div className="wf__nav">
          <button className="btn btn--ghost btn--sm" onClick={() => { setI((i - 1 + POD_STEPS.length) % POD_STEPS.length); setAuto(false); }}>Previous</button>
          <button className="btn btn--ghost btn--sm" onClick={() => { setI((i + 1) % POD_STEPS.length); setAuto(false); }}>Next step</button>
          <button className="textlink" onClick={() => setAuto(!auto)}>{auto ? "Pause" : "Play"}</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Existing systems hub ---------- */
export function SystemsHub() {
  const items = [["TMS", "Loads & status"], ["Email", "Gmail · Outlook"], ["WhatsApp", "Drivers & carriers"], ["Load boards", "Capacity"], ["Accounting", "Invoices"], ["Tracking", "ELD · GPS"], ["Storage", "Documents"], ["Team chat", "Alerts"]];
  return (
    <div className="hub">
      {items.slice(0, 4).map(([a, b]) => <div key={a} className="hub__i"><small>{b}</small>{a}</div>)}
      <div className="hub__core"><small>Visition</small><b>Your AI agents</b><span>Follow your SOPs</span></div>
      {items.slice(4).map(([a, b]) => <div key={a} className="hub__i"><small>{b}</small>{a}</div>)}
    </div>
  );
}

/* ---------- Workspace concept mock ---------- */
export function WorkspaceMock() {
  const nav = ["Overview", "My Agents", "Agent Builder", "Workflow Studio", "SOP Library", "Integrations", "Tasks & Approvals", "Analytics"];
  const agents = [["POD Collector", "Running", "v1.3"], ["Document Processor", "Running", "v2.0"], ["Invoice Auditor", "Paused", "v1.1"], ["Tracking Agent", "Running", "v1.0"]];
  return (
    <div className="wm" aria-label="Concept of the future Visition AI Workspace">
      <aside className="wm__side">
        <div className="wm__org"><i />Acme Freight<small>Operations</small></div>
        {nav.map((n, k) => <div key={n} className={`wm__nav ${k === 0 ? "is-on" : ""}`}>{n}</div>)}
      </aside>
      <div className="wm__main">
        <div className="wm__head"><b>Overview</b><span className="tag tag--mint">Workspace active</span></div>
        <div className="wm__kpis">
          {[["Active agents", "4"], ["Tasks today", "128"], ["Awaiting approval", "4"], ["Failed / paused", "1"]].map(([a, b]) => <div key={a}><small>{a}</small><strong>{b}</strong></div>)}
        </div>
        <div className="wm__cols">
          <div className="wm__card">
            <small>My agents</small>
            {agents.map(([n, s, v]) => <div key={n} className="wm__row"><span>{n}</span><span className="faint mono">{v}</span><em className={`tag ${s === "Running" ? "tag--mint" : "tag--amber"}`}>{s}</em></div>)}
          </div>
          <div className="wm__card">
            <small>Approvals</small>
            {[["Invoice 48213", "$2,250.00"], ["New carrier: Ridge Haul", "Onboarding"], ["POD discrepancy 48190", "Page missing"]].map(([a, b]) => <div key={a} className="wm__row"><span>{a}</span><span className="faint">{b}</span><em className="tag tag--amber">Review</em></div>)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Operations Architect flow ---------- */
export function ArchitectFlow() {
  return (
    <div className="arch">
      <div className="arch__req"><small>User request</small>"Build an agent to handle our missing POD process."</div>
      <div className="arch__core"><b>Operations Architect</b><span>Understands the request, asks questions, reviews SOPs and identifies the systems involved.</span></div>
      <div className="arch__four">
        {[["SOP mapping", "Extract rules and exceptions"], ["Workflow design", "Map triggers and actions"], ["Agent design", "Assign roles and tools"], ["Integration setup", "Connect company systems"]].map(([a, b]) => <div key={a}><b>{a}</b><span>{b}</span></div>)}
      </div>
      <div className="arch__step"><b>Build proposal and approval</b><span>Client reviews the workflow, permissions, integrations and estimated usage.</span></div>
      <div className="arch__step arch__step--go"><b>AI agent becomes operational</b><span>Runs the approved SOP, reports activity, and escalates exceptions to people.</span></div>
    </div>
  );
}

/* Small coloured tile with an icon, used in worker chips */
export const IconTile = ({ name, tint = 0, size = 14 }) => <span className={`itile tint${tint % 6}`}><Icon name={name} size={size} stroke={2} /></span>;

export function AgentCard({ a, i = 0 }) {
  return (
    <Link to={`/agents/${a.slug}`} className="card acard" data-reveal style={{ "--d": `${(i % 3) * 70}ms` }}>
      <Media name={`agent-${a.slug}`} label={a.name} icon={AGENT_ICON[a.slug]} tint={i + 1} ratio="16/8" />
      <div className="acard__body">
        <div className="acard__row"><span className={`ictile tint${(i + 1) % 6}`}><Icon name={AGENT_ICON[a.slug]} size={20} /></span><span className="tag tag--mint">Agent</span></div>
        <h3>{a.name}</h3>
        <p>{a.role}</p>
        <span className="textlink">View profile →</span>
      </div>
    </Link>
  );
}

export function SolutionCard({ s, i = 0, num }) {
  return (
    <Link to={`/solutions/${s.slug}`} className="card sc" data-reveal style={{ "--d": `${(i % 3) * 70}ms` }}>
      <Media name={`solution-${s.slug}`} label={s.name} icon={SOLUTION_ICON[s.slug]} tint={i} />
      <div className="sc__body">
        <div className="sc__row"><span className={`ictile tint${i % 6}`}><Icon name={SOLUTION_ICON[s.slug]} size={22} /></span>{num && <span className="num">{num}</span>}</div>
        <h3>{s.name}</h3>
        <p>{s.tagline}</p>
        <div className="sc__div" />
        <small>Agents</small>
        <ul className="wchips">
          {s.agents.map((x, k) => { const ag = agentBySlug(x); return <li key={x}><IconTile name={AGENT_ICON[x]} tint={i + k} />{ag.name}</li>; })}
        </ul>
      </div>
    </Link>
  );
}
