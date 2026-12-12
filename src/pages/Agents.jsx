import { CtaBand, MainCtas, PageHero, SectionHead } from "../components/Ui.jsx";
import { AgentCard } from "../components/Visuals.jsx";
import { AGENTS } from "../data/agents.js";
import { Link } from "react-router-dom";

export default function Agents() {
  return (
    <>
      <PageHero eyebrow="AI Agents" title={<>Meet the <span className="hl">digital workers.</span></>} text="A solution is a department-level problem. An agent is the individual worker assigned to a particular responsibility, with its own SOP, tools, permissions and escalation rules.">
        <MainCtas start="Request an agent" />
      </PageHero>

      <section className="light sec">
        <div className="wrap">
          <SectionHead eyebrow="Agent directory" title="Who does what." text="Each agent has one clear responsibility. Start with one, then connect more as your operation grows." />
          <div className="atable" data-reveal>
            <div className="atable__h"><span>Agent</span><span>Responsibility</span><span /></div>
            {AGENTS.map((a) => (
              <Link key={a.slug} to={`/agents/${a.slug}`} className="atable__r"><b>{a.name}</b><span className="muted">{a.role}</span><span className="textlink">Profile →</span></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="dark sec">
        <div className="wrap">
          <SectionHead eyebrow="Profiles" title={<>Every agent is <span className="hl">documented.</span></>} text="Job description, inputs and outputs, SOP, connected tools, permissions, escalation rules and activity history." />
          <div className="grid g3">{AGENTS.map((a, i) => <AgentCard key={a.slug} a={a} i={i} />)}
            <Link to="/contact?type=start" className="card acard acard--new" data-reveal>
              <div className="acard__top"><span className="acard__av">+</span></div>
              <h3>Need a different agent?</h3>
              <p>Describe the job. We'll design an agent around your SOP.</p>
              <span className="textlink">Get started →</span>
            </Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
