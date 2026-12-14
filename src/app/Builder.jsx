import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Icon } from "../components/Icons.jsx";
import { agentBySlug } from "../data/agents.js";
import { SOLUTIONS } from "../data/solutions.js";
import { CONFIG } from "../config.js";
import { deliver, useApp } from "../lib/store.js";
import { PageHead } from "./ui.jsx";

// A guided template, not a live language model. It matches keywords to our
// solution areas and drafts a first proposal that the client can edit.
const KEYS = [
  ["freight-procurement", /carrier|rfq|rate|quote|bid|procure|capacity/i],
  ["document-processing", /pod|bol|document|invoice|paperwork|scan|ocr/i],
  ["tracking-visibility", /track|eta|late|visib|status|delay|check call/i],
  ["customer-service", /customer|inquir|support|email|whatsapp|shipper/i],
  ["dispatch-operations", /dispatch|driver|assign|route|schedule/i],
  ["compliance-onboarding", /onboard|compliance|insurance|safety|carrier packet|coi/i],
];
function draft(text, agent) {
  const slug = agent?.solution || (KEYS.find(([, re]) => re.test(text)) || [])[0];
  const sol = SOLUTIONS.find((s) => s.slug === slug) || SOLUTIONS[0];
  const base = agent;
  const short = text.trim().split(/[.\n]/)[0].slice(0, 70);
  return {
    name: base ? `${base.name} (live deployment)` : (short ? short.replace(/^(i want|i need|we need|build|create)( an? )?/i, "").replace(/^./, (c) => c.toUpperCase()) : "Custom agent"),
    area: sol.name,
    purpose: text.trim() || base?.job || "",
    inputs: (base?.inputs || ["Emails and messages from your team", "Data from your TMS or spreadsheets"]).join("\n"),
    integrations: base?.tools || ["Email", "TMS"],
    sop: (base?.sop || sol.sop || []).slice(0, 7).join("\n"),
    approvals: (base?.escalation || ["Anything above your spend limit", "Anything the agent is unsure about"]).join("\n"),
    permissions: (base?.permissions || ["Read-only access first", "Send messages only to approved contacts"]).join("\n"),
    testing: "Run on 2 weeks of past loads side by side with your team, then go live on one lane or one customer before widening.",
  };
}

const QUESTIONS = [
  "Which tools does your team use for this work today (TMS, email, WhatsApp, spreadsheets)?",
  "Roughly how many loads or documents does this cover per week?",
  "What should the agent never decide alone?",
];

export default function Builder() {
  const { user, addRequest } = useApp();
  const [params] = useSearchParams();
  const agent = agentBySlug(params.get("agent"));
  const [msgs, setMsgs] = useState([{ from: "bot", t: agent ? `You'd like ${agent.name} running on your real systems. Tell me about your setup and I'll draft the request.` : "Describe the agent or workflow you need in your own words. Mention the task, who does it today and what tools are involved." }]);
  const [input, setInput] = useState("");
  const [prop, setProp] = useState(agent ? draft("", agent) : null);
  const [qi, setQi] = useState(0);
  const [priority, setPriority] = useState("Normal");
  const [golive, setGolive] = useState("Within 1 month");
  const [notes, setNotes] = useState("");
  const [done, setDone] = useState(null);
  const [state, setState] = useState("");

  const send = (e) => {
    e.preventDefault();
    const t = input.trim(); if (!t) return;
    const out = [...msgs, { from: "me", t }];
    if (!prop) {
      const p = draft(t, agent); setProp(p);
      out.push({ from: "bot", t: `Thanks. I drafted a first version on the right, matched to our ${p.area.toLowerCase()} work. Edit anything that's off.` }, { from: "bot", t: QUESTIONS[0] }); setQi(1);
    } else {
      setProp((p) => ({ ...p, notes: undefined, purpose: p.purpose + (qi <= QUESTIONS.length ? `\n${t}` : "") }));
      out.push({ from: "bot", t: qi < QUESTIONS.length ? QUESTIONS[qi] : "Noted. Review the draft, set priority, then submit when you're ready." }); setQi(qi + 1);
    }
    setMsgs(out); setInput("");
  };
  const set = (k) => (e) => setProp({ ...prop, [k]: e.target.value });

  const submit = async () => {
    const payload = { kind: "agent", ...prop, integrations: prop.integrations, priority, golive, notes, client: { name: user.name, email: user.email, company: user.profile.company, bizType: user.profile.bizType } };
    const r = addRequest({ type: "agent", title: prop.name, area: prop.area, summary: prop.purpose.slice(0, 160), priority, golive, payload });
    const res = await deliver(CONFIG.formEndpoint, { id: r.id, ...payload });
    setState(res); setDone(r);
  };

  if (done) return (
    <div className="card done">
      <span className="ictile tint0"><Icon name="check" size={26} stroke={2.6} /></span>
      <h2>Request {done.id} submitted</h2>
      <p className="muted">{state === "sent" ? "Our team has it and will reply with scoping questions and a custom quote." : state === "failed" ? "We couldn't reach our server, so this is saved in your workspace. Please email it to the team from Requests." : "Saved in your workspace. This demo isn't connected to our inbox yet, so use “Email to team” on the Requests page to send it."}</p>
      <div className="actions" style={{ justifyContent: "center" }}><Link to="/app/requests" className="btn btn--slate">View requests</Link><button className="btn btn--ghost" onClick={() => window.location.reload()}>Another request</button></div>
    </div>
  );

  return (
    <>
      <PageHead title="Request an agent" text="Describe what you need. We draft it with you, then our team quotes it." />
      <div className="build">
        <section className="card chat">
          <div className="chat__log" aria-live="polite">
            {msgs.map((m, i) => <p key={i} className={`msg msg--${m.from}`}>{m.t}</p>)}
          </div>
          <form className="chat__in" onSubmit={send}>
            <textarea rows={2} value={input} onChange={(e) => setInput(e.target.value)} placeholder={prop ? "Answer or add detail" : "e.g. Chase carriers for rates on every new spot load and rank the replies"} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) send(e); }} />
            <button className="btn btn--slate btn--sm" type="submit"><Icon name="send" size={15} />Send</button>
          </form>
          <p className="note">Guided assistant: it drafts from templates and doesn't understand free text deeply. Our team reviews everything.</p>
        </section>

        <section className="card prop">
          <div className="card__h"><h2>Draft proposal</h2>{prop && <span className="tag tag--mint">{prop.area}</span>}</div>
          {!prop ? <p className="muted">Your draft appears here after your first message.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="form">
              <label>Agent name<input value={prop.name} onChange={set("name")} required /></label>
              <label>Purpose<textarea rows={3} value={prop.purpose} onChange={set("purpose")} /></label>
              <label>Inputs it needs<textarea rows={3} value={prop.inputs} onChange={set("inputs")} /></label>
              <label>Integrations<input value={prop.integrations.join(", ")} onChange={(e) => setProp({ ...prop, integrations: e.target.value.split(",").map((x) => x.trim()).filter(Boolean) })} /></label>
              <label>Business rules and SOP (one step per line)<textarea rows={6} value={prop.sop} onChange={set("sop")} /></label>
              <label>Human approval points<textarea rows={3} value={prop.approvals} onChange={set("approvals")} /></label>
              <label>Permissions<textarea rows={3} value={prop.permissions} onChange={set("permissions")} /></label>
              <label>Testing plan<textarea rows={3} value={prop.testing} onChange={set("testing")} /></label>
              <div className="two">
                <label>Priority<select value={priority} onChange={(e) => setPriority(e.target.value)}><option>Low</option><option>Normal</option><option>High</option><option>Urgent</option></select></label>
                <label>Go-live target<select value={golive} onChange={(e) => setGolive(e.target.value)}><option>As soon as possible</option><option>Within 1 month</option><option>Within 3 months</option><option>Not sure</option></select></label>
              </div>
              <label>Anything else<textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} /></label>
              <button className="btn btn--slate" type="submit">Submit to Visition team</button>
            </form>
          )}
        </section>
      </div>
    </>
  );
}
