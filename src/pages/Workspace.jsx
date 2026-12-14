import { CtaBand, Eyebrow, MainCtas, PageHero, SectionHead } from "../components/Ui.jsx";
import { Icon } from "../components/Icons.jsx";
import { ArchitectFlow, WorkspaceMock } from "../components/Visuals.jsx";

const MODULES = [
  ["Overview", "Active agents, tasks completed, approvals waiting, failed or paused runs."],
  ["My Agents", "Each agent's status, SOP version, connected systems, logs and performance."],
  ["Agent Builder", "Describe the job in plain language and review a structured build proposal."],
  ["Workflow Studio", "See and connect how agents hand work to each other."],
  ["SOP Library", "Upload manuals and policies; keep versioned, structured instructions."],
  ["Integrations", "Connect TMS, email, WhatsApp, load boards, accounting and storage."],
  ["Tasks & Approvals", "The human control center for exceptions and sensitive actions."],
  ["Analytics", "Processing time, success rate, escalation rate and agent usage."],
];

export default function Workspace() {
  return (
    <>
      <PageHero eyebrow="Roadmap concept" title={<>Visition <span className="hl">AI Workspace.</span></>} text="One workspace to build, manage and orchestrate your logistics AI workforce. This is a design concept for what we're building toward, not a live product yet.">
        <MainCtas start="Join the early list" />
      </PageHero>
      <section className="dark dark--deep sec--tight"><div className="wrap" data-reveal><WorkspaceMock /><p className="note" style={{ marginTop: 14, textAlign: "right" }}>Concept · sample data · not yet available</p></div></section>
      <section className="light sec">
        <div className="wrap">
          <SectionHead eyebrow="Eight modules" title={<>Agents, Studio, SOPs <span className="dim">and Control.</span></>} />
          <div className="grid g4">{MODULES.map(([t, d], i) => <article key={t} className="card" data-reveal style={{ "--d": `${(i % 4) * 60}ms` }}><div className="prob__top"><span className={`ictile tint${i % 6}`}><Icon name={["chart", "bot", "plug", "route", "file-text", "plug", "check", "chart"][i]} size={20} /></span><span className="num">{String(i + 1).padStart(2, "0")}</span></div><h3 className="h3s">{t}</h3><p className="muted">{d}</p></article>)}</div>
        </div>
      </section>
      <section className="light light--alt sec">
        <div className="wrap">
          <SectionHead eyebrow="Operations Architect" title={<>Describe the work. <span className="hl">We architect the agent.</span></>} text="The Operations Architect turns a plain-language request into a reviewed, approved build." />
          <div data-reveal><ArchitectFlow /></div>
        </div>
      </section>
      <CtaBand eyebrow="Early access" title={<>Shape the workspace <span className="hl">with us.</span></>} text="Start with a custom agent today. Clients who start now help decide what the workspace does first." />
    </>
  );
}
