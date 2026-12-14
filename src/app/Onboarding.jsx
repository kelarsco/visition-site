import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Icon } from "../components/Icons.jsx";
import { useApp } from "../lib/store.js";

const BIZ = [["Freight broker", "search"], ["Carrier", "truck"], ["Freight forwarder", "globe"], ["3PL", "layers"], ["Courier", "box"], ["Warehouse", "building"], ["Fleet operator", "route"], ["Other", "bot"]];
const AREAS = [["Procurement", "Finding and pricing capacity"], ["Dispatch", "Loads, drivers and updates"], ["Documents", "BOLs, PODs, rate cons"], ["Tracking", "Check calls and ETAs"], ["Carrier management", "Onboarding and compliance"], ["Billing", "Invoices and payments"]];
const TOOLS = ["TMS", "Gmail", "Outlook", "WhatsApp", "Google Drive", "SharePoint", "QuickBooks", "Xero", "Samsara / Motive", "Load boards", "Spreadsheets", "n8n / Make"];
const DOCS = [["Written SOPs", "Our processes are documented"], ["Partly written", "Some written, some in people's heads"], ["In people's heads", "We'd need help writing them down"]];
const CHANNELS = ["WhatsApp", "Email", "Phone calls", "SMS", "Driver app"];
const AUTON = [["Ask me first", "Approve every action before it happens"], ["Only the important stuff", "Ask for money, customers and exceptions"], ["Mostly on its own", "Handle routine work, send me a daily report"]];
const TEAM = ["1–5", "6–15", "16–50", "50+"];
const VOL = ["Under 25 loads / week", "25–100", "100–500", "500+"];
const STEPS = ["Contact", "Business", "Your operation", "Review"];

const toggle = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

export default function Onboarding() {
  const nav = useNavigate();
  const { user, saveProfile } = useApp();
  const [step, setStep] = useState(0);
  const [p, setP] = useState(() => ({ name: user?.name || "", company: "", role: "", phone: "", country: "", bizType: "", teamSize: "", volume: "", areas: [], tools: [], docs: "", channels: [], autonomy: "", notes: "", ...(user?.profile || {}) }));
  const set = (k, v) => setP((x) => ({ ...x, [k]: v }));

  useEffect(() => { if (!user) nav("/signup", { replace: true }); }, [user, nav]);
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [step]);

  const valid = [
    p.name && p.company,
    p.bizType && p.teamSize && p.volume,
    p.areas.length > 0 && p.docs && p.autonomy,
    true,
  ][step];

  const next = (e) => {
    e.preventDefault();
    if (step < 3) return setStep(step + 1);
    saveProfile(p);
    nav("/setup");
  };

  return (
    <div className="onb wrap">
      <ol className="onb__steps" aria-label="Progress">
        {STEPS.map((s, i) => <li key={s} className={i === step ? "on" : i < step ? "done" : ""}><span>{i < step ? "✓" : i + 1}</span>{s}</li>)}
      </ol>
      <form className="onb__card light" onSubmit={next}>
        {step === 0 && <>
          <h1 className="onb__h">Let's start with you</h1>
          <p className="muted">So we know who we're building the workspace for.</p>
          <div className="two"><label>Full name<input value={p.name} onChange={(e) => set("name", e.target.value)} required /></label><label>Company<input value={p.company} onChange={(e) => set("company", e.target.value)} required autoComplete="organization" /></label></div>
          <div className="two"><label>Your role<input value={p.role} onChange={(e) => set("role", e.target.value)} placeholder="Operations manager" /></label><label>Phone / WhatsApp<input value={p.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel" /></label></div>
          <label>Country<input value={p.country} onChange={(e) => set("country", e.target.value)} autoComplete="country-name" /></label>
        </>}

        {step === 1 && <>
          <h1 className="onb__h">What kind of business is it?</h1>
          <p className="muted">This decides which departments and agents we show you first.</p>
          <div className="opts">{BIZ.map(([b, ic]) => <button type="button" key={b} className={`opt ${p.bizType === b ? "on" : ""}`} onClick={() => set("bizType", b)}><Icon name={ic} size={22} />{b}</button>)}</div>
          <fieldset><legend>Team size (people in operations)</legend><div className="pick">{TEAM.map((t) => <label key={t}><input type="radio" name="team" checked={p.teamSize === t} onChange={() => set("teamSize", t)} /><span>{t}</span></label>)}</div></fieldset>
          <fieldset><legend>Volume</legend><div className="pick">{VOL.map((t) => <label key={t}><input type="radio" name="vol" checked={p.volume === t} onChange={() => set("volume", t)} /><span>{t}</span></label>)}</div></fieldset>
        </>}

        {step === 2 && <>
          <h1 className="onb__h">How does your team work?</h1>
          <p className="muted">We'll shape the workspace around your answers.</p>
          <fieldset><legend>Where do you want help first? (pick any)</legend>
            <div className="opts opts--sm">{AREAS.map(([a, d]) => <button type="button" key={a} className={`opt opt--col ${p.areas.includes(a) ? "on" : ""}`} onClick={() => set("areas", toggle(p.areas, a))}><b>{a}</b><span>{d}</span></button>)}</div></fieldset>
          <fieldset><legend>How are your processes documented?</legend>
            <div className="opts opts--sm">{DOCS.map(([a, d]) => <button type="button" key={a} className={`opt opt--col ${p.docs === a ? "on" : ""}`} onClick={() => set("docs", a)}><b>{a}</b><span>{d}</span></button>)}</div></fieldset>
          <fieldset><legend>How should AI behave?</legend>
            <div className="opts opts--sm">{AUTON.map(([a, d]) => <button type="button" key={a} className={`opt opt--col ${p.autonomy === a ? "on" : ""}`} onClick={() => set("autonomy", a)}><b>{a}</b><span>{d}</span></button>)}</div></fieldset>
          <fieldset><legend>How do you talk to drivers and carriers?</legend>
            <div className="pick">{CHANNELS.map((t) => <label key={t}><input type="checkbox" checked={p.channels.includes(t)} onChange={() => set("channels", toggle(p.channels, t))} /><span>{t}</span></label>)}</div></fieldset>
          <fieldset><legend>Tools you use today</legend>
            <div className="pick">{TOOLS.map((t) => <label key={t}><input type="checkbox" checked={p.tools.includes(t)} onChange={() => set("tools", toggle(p.tools, t))} /><span>{t}</span></label>)}</div></fieldset>
          <label>Anything else we should know? (optional)<textarea rows="3" value={p.notes} onChange={(e) => set("notes", e.target.value)} /></label>
        </>}

        {step === 3 && <>
          <h1 className="onb__h">Ready to build your workspace?</h1>
          <p className="muted">Here is what we'll use. You can change any of it later in Settings.</p>
          <dl className="review">
            {[["Name", p.name], ["Company", p.company], ["Role", p.role], ["Business", p.bizType], ["Team / volume", `${p.teamSize} people · ${p.volume}`], ["Help first with", p.areas.join(", ")], ["Documentation", p.docs], ["AI behavior", p.autonomy], ["Channels", p.channels.join(", ")], ["Tools", p.tools.join(", ")]].filter(([, v]) => v).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </>}

        <div className="onb__nav">
          {step > 0 ? <button type="button" className="btn btn--ghost" onClick={() => setStep(step - 1)}>Back</button> : <span />}
          <button className="btn btn--slate" type="submit" disabled={!valid}>{step === 3 ? "Build my workspace" : "Continue"}</button>
        </div>
      </form>
    </div>
  );
}
