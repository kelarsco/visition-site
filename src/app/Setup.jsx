import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Icon } from "../components/Icons.jsx";
import { agentBySlug } from "../data/agents.js";
import { recommendAgents, useApp } from "../lib/store.js";

const DURATION = 10000;
const WORDS = ["POD", "BOL", "ETA", "TMS", "rate_con", "driver", "carrier", "load", "invoice", "SOP", "approve", "route", "dock", "lane", "tender", "quote", "check_call", "detention", "lumper", "appt"];

function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

function DataRain({ tokens }) {
  const cols = useMemo(() => {
    const r = rnd(4242);
    return Array.from({ length: 14 }, (_, c) => {
      const lines = Array.from({ length: 26 }, () => {
        const hex = Math.floor(r() * 65535).toString(16).padStart(4, "0");
        const w = r() < 0.3 && tokens.length ? tokens[Math.floor(r() * tokens.length)] : WORDS[Math.floor(r() * WORDS.length)];
        return `${hex} ${w}${r() < 0.5 ? " ✓" : r() < 0.5 ? " →" : ""}`;
      });
      return { lines, dur: 9 + r() * 10, delay: -r() * 12, op: 0.25 + r() * 0.5 };
    });
  }, [tokens]);
  return (
    <div className="rain" aria-hidden="true">
      {cols.map((c, i) => (
        <div key={i} className="rain__col" style={{ "--dur": `${c.dur}s`, "--del": `${c.delay}s`, opacity: c.op }}>
          <div>{c.lines.concat(c.lines).map((l, k) => <span key={k}>{l}</span>)}</div>
        </div>
      ))}
    </div>
  );
}

export default function Setup() {
  const nav = useNavigate();
  const { user, createWorkspace } = useApp();
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const made = useRef(false);

  useEffect(() => {
    if (!user) nav("/signup", { replace: true });
    else if (!user.profile) nav("/onboarding", { replace: true });
  }, [user, nav]);

  const p = user?.profile;
  const agents = useMemo(() => recommendAgents(p).map((s) => agentBySlug(s)?.name).filter(Boolean), [p]);
  const stages = useMemo(() => [
    `Reading your business profile${p?.company ? ` · ${p.company}` : ""}`,
    `Mapping how your team works · ${p?.docs || "SOP style"}`,
    `Matching departments · ${(p?.areas || []).slice(0, 3).join(", ") || "Operations"}`,
    `Selecting agents · ${agents.slice(0, 3).join(", ")}`,
    `Applying your approval rules · ${p?.autonomy || "Ask first"}`,
    `Preparing connections · ${(p?.tools || []).slice(0, 3).join(", ") || "your tools"}`,
    "Building your dashboard",
  ], [p, agents]);
  const tokens = useMemo(() => [p?.company, p?.bizType, ...(p?.areas || []), ...(p?.tools || []), ...(p?.channels || [])].filter(Boolean).map((t) => t.replace(/\s+/g, "_").toLowerCase()), [p]);

  useEffect(() => {
    if (!p) return;
    const t0 = performance.now();
    let raf;
    const tick = (t) => {
      const v = Math.min(1, (t - t0) / DURATION);
      setPct(v);
      if (v < 1) raf = requestAnimationFrame(tick);
      else {
        if (!made.current) { made.current = true; createWorkspace(); }
        setDone(true);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [p]); // eslint-disable-line

  const stage = Math.min(stages.length - 1, Math.floor(pct * stages.length));

  return (
    <div className="setup wrap">
      <div className="setup__left">
        <span className="eyebrow">Building your workspace</span>
        <h1 className="h2 setup__h">Shaping it around <span className="hl">how you work.</span></h1>
        <ol className="stages">
          {stages.map((s, i) => (
            <li key={s} className={i < stage || done ? "done" : i === stage ? "now" : ""}>
              <span className="stages__dot">{i < stage || done ? <Icon name="check" size={13} stroke={3} /> : null}</span>{s}
            </li>
          ))}
        </ol>
        <div className="setup__bar"><i style={{ width: `${Math.round(pct * 100)}%` }} /></div>
        <span className="note">{Math.round(pct * 100)}%</span>
      </div>
      <div className="setup__right">
        <DataRain tokens={tokens} />
        <div className="setup__core"><div className="ring" /><b>{Math.round(pct * 100)}%</b><small>{p?.company || "Your"} workspace</small></div>
        {[p?.bizType, ...(p?.areas || []).slice(0, 2), ...(p?.channels || []).slice(0, 1), p?.autonomy].filter(Boolean).slice(0, 6).map((t, i) => <span key={t} className="fly" style={{ "--i": i }}>{t}</span>)}
      </div>

      {done && (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="rdy">
          <div className="modal__card light">
            <span className="modal__ok"><Icon name="check" size={28} stroke={2.5} /></span>
            <h2 id="rdy" className="h3">Your workspace is ready</h2>
            <p className="muted">We set up <b>{user?.workspace?.name || `${p?.company}'s workspace`}</b> with {agents.length} suggested agents, your approval preferences and a place to request anything custom.</p>
            <ul className="modal__list">{agents.slice(0, 4).map((a) => <li key={a}><Icon name="check" size={14} stroke={2.6} />{a}</li>)}</ul>
            <button className="btn btn--slate btn--block" autoFocus onClick={() => nav("/app", { replace: true })}>Go to dashboard</button>
          </div>
        </div>
      )}
    </div>
  );
}
