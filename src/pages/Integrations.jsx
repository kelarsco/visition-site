import { useState } from "react";
import { CtaBand, MainCtas, PageHero, SectionHead } from "../components/Ui.jsx";
import { SystemsHub } from "../components/Visuals.jsx";
import { INTEGRATIONS, STATUS } from "../data/integrations.js";

export default function Integrations() {
  const [filter, setFilter] = useState("all");
  return (
    <>
      <PageHero eyebrow="Integrations" title={<>Your existing systems stay. <span className="hl">Your AI agents work with them.</span></>} text="Agents connect to the tools your team already runs. Here is every category we work with, and the honest status of each connection." aside={<SystemsHub />}>
        <MainCtas start="Check my stack" />
      </PageHero>

      <section className="light sec">
        <div className="wrap">
          <SectionHead eyebrow="By category" title="What connects, and how." text="Status tells you how each tool is connected today. If yours isn't listed, agents can usually work through email, shared folders or messages.">
            <div className="filters" role="group" aria-label="Filter by status">
              {["all", ...Object.keys(STATUS)].map((k) => <button key={k} className={`chip ${filter === k ? "chip--on" : ""}`} onClick={() => setFilter(k)}>{k === "all" ? "All" : STATUS[k].label}</button>)}
            </div>
          </SectionHead>
          <div className="intg">
            {INTEGRATIONS.map((c) => {
              const items = c.items.filter(([, s]) => filter === "all" || s === filter);
              if (!items.length) return null;
              return (
                <div key={c.cat} className="intg__row">
                  <div><h3>{c.cat}</h3><p className="muted">{c.desc}</p></div>
                  <div className="intg__items">
                    {items.map(([n, s]) => <div key={n} className="intg__i"><span className="intg__logo">{n[0]}</span><b>{n}</b><em className={`st st--${s}`}>{STATUS[s].label}</em></div>)}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="stlegend">
            {Object.entries(STATUS).map(([k, v]) => <div key={k}><em className={`st st--${k}`}>{v.label}</em><span className="muted">{v.note}</span></div>)}
          </div>
          <p className="note" style={{ marginTop: 18 }}>Product names are trademarks of their owners and are listed to describe compatibility only.</p>
        </div>
      </section>
      <CtaBand title={<>Tell us your stack. <span className="hl">We'll show you the agent.</span></>} />
    </>
  );
}
