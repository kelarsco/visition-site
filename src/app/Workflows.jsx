import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Icon } from "../components/Icons.jsx";
import { SOLUTIONS } from "../data/solutions.js";
import { CONFIG } from "../config.js";
import { deliver, useApp } from "../lib/store.js";
import { PageHead } from "./ui.jsx";

const TYPES = [["trigger", "Trigger"], ["agent", "Agent step"], ["decision", "Decision"], ["human", "Human approval"]];
const mk = (text, i, n) => ({ id: Math.random().toString(36).slice(2), text, type: i === 0 ? "trigger" : i === n - 1 ? "human" : "agent" });

export default function Workflows() {
  const { user, addRequest } = useApp();
  const nav = useNavigate();
  const [sol, setSol] = useState(null);
  const [name, setName] = useState("");
  const [steps, setSteps] = useState([]);
  const [busy, setBusy] = useState(false);

  const pick = (s) => { setSol(s); setName(`${s.name} workflow`); setSteps(s.sop.map((t, i) => mk(t, i, s.sop.length))); };
  const upd = (id, patch) => setSteps(steps.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  const move = (i, d) => { const a = [...steps]; const j = i + d; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; setSteps(a); };

  const submit = async () => {
    setBusy(true);
    const payload = { kind: "workflow", name, area: sol.name, steps: steps.map(({ type, text }) => ({ type, text })), client: { name: user.name, email: user.email, company: user.profile.company } };
    const r = addRequest({ type: "workflow", title: name, area: sol.name, summary: `${steps.length} steps`, priority: "Normal", golive: "Not sure", payload });
    await deliver(CONFIG.formEndpoint, { id: r.id, ...payload });
    nav("/app/requests");
  };

  return (
    <>
      <PageHead title="Workflows" text="Start from a template, shape the steps to match how your team works, then send it for a quote." />
      {!sol ? (
        <div className="grid3">
          {SOLUTIONS.map((s) => (
            <button key={s.slug} className="card tpl" onClick={() => pick(s)}>
              <h3>{s.name}</h3><p className="muted">{s.sop.length} steps · {s.tasks.slice(0, 2).join(", ")}</p><span className="textlink">Use template →</span>
            </button>
          ))}
        </div>
      ) : (
        <section className="card">
          <div className="card__h"><input className="title-in" value={name} onChange={(e) => setName(e.target.value)} aria-label="Workflow name" /><button className="textlink" onClick={() => setSol(null)}>Change template</button></div>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.id} className={`step step--${s.type}`}>
                <span className="step__n">{i + 1}</span>
                <select value={s.type} onChange={(e) => upd(s.id, { type: e.target.value })} aria-label="Step type">{TYPES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
                <input value={s.text} onChange={(e) => upd(s.id, { text: e.target.value })} aria-label="Step" />
                <button className="iconbtn" onClick={() => move(i, -1)} title="Move up"><Icon name="up" size={15} /></button>
                <button className="iconbtn" onClick={() => move(i, 1)} title="Move down"><Icon name="down" size={15} /></button>
                <button className="iconbtn" onClick={() => setSteps(steps.filter((x) => x.id !== s.id))} title="Delete"><Icon name="trash" size={15} /></button>
              </li>
            ))}
          </ol>
          <div className="actions" style={{ marginTop: 18 }}>
            <button className="btn btn--ghost btn--sm" onClick={() => setSteps([...steps, { id: Math.random().toString(36).slice(2), text: "New step", type: "agent" }])}><Icon name="plus" size={15} />Add step</button>
            <button className="btn btn--slate btn--sm" disabled={busy || !steps.length} onClick={submit}>Request this workflow</button>
          </div>
        </section>
      )}
    </>
  );
}
