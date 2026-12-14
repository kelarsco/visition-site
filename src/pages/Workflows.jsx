import { CtaBand, Eyebrow, MainCtas, PageHero, SectionHead, Ticks, H2 } from "../components/Ui.jsx";
import { Icon } from "../components/Icons.jsx";
import { POD_STEPS, WorkflowDemo } from "../components/Visuals.jsx";

const ANAT_ICONS = ["bot", "file-text", "layers", "plug", "shield", "chart", "phone", "scan"];
const ANATOMY = [
  ["A defined role", "One responsibility, written down."],
  ["Company-specific instructions", "Your terms, customers and exceptions."],
  ["A versioned SOP", "Every change tracked, nothing silent."],
  ["Approved tools only", "It uses what you allow, nothing else."],
  ["Access permissions", "Read, draft or act, set per system."],
  ["Execution limits", "How often, how much, how far."],
  ["Escalation rules", "When to stop and ask a person."],
  ["A complete activity log", "What it did, when and why."],
];

export default function Workflows() {
  return (
    <>
      <PageHero eyebrow="Workflows & SOPs" title={<>We don't connect triggers. <span className="hl">We encode how you work.</span></>} text="Most automation stitches apps together. We start from your standard operating procedures, including the rules, exceptions and approvals, and build agents that execute them.">
        <MainCtas start="Map my workflow" />
      </PageHero>

      <section className="dark dark--deep sec">
        <div className="wrap">
          <SectionHead eyebrow="Example · Missing POD workflow" title={<>One SOP, <span className="hl">seven steps.</span></>} text="Click through the agent, its tools, the decision point and the human approval stage." />
          <div data-reveal><WorkflowDemo autoplay={false} /></div>
          <div className="legend" data-reveal>
            <span><i className="lg lg--t" />Trigger</span><span><i className="lg lg--a" />Agent action</span><span><i className="lg lg--d" />Decision</span><span><i className="lg lg--h" />Human approval</span>
          </div>
        </div>
      </section>

      <section className="light sec">
        <div className="wrap split split--top">
          <div data-reveal>
            <Eyebrow>The written SOP</Eyebrow>
            <H2>Before any code, <span className="hl">the process on paper.</span></H2>
            <p className="lede" style={{ marginTop: 20 }}>This is the document your team reviews and signs off. The agent is built from it, and changes to it are versioned.</p>
          </div>
          <div className="sopdoc" data-reveal style={{ "--d": "100ms" }}>
            <div className="sopdoc__h"><b>SOP-DOC-014 · POD collection</b><span className="note">v1.0 · example</span></div>
            <ol>{POD_STEPS.map((s, i) => <li key={s.t}><b>{i + 1}. {s.t}</b><span>{s.d}</span></li>)}</ol>
            <div className="sopdoc__f"><span>Approver: Operations manager</span><span>Escalation: Dispatch lead</span></div>
          </div>
        </div>
      </section>

      <section className="light light--alt sec">
        <div className="wrap">
          <SectionHead eyebrow="Agent anatomy" title="What every deployed agent has." text="These controls are what make an agent reliable enough for freight operations." />
          <div className="grid g4">{ANATOMY.map(([t, d], i) => <div key={t} className="card anat" data-reveal style={{ "--d": `${(i % 4) * 60}ms` }}><div className="prob__top"><span className={`ictile tint${i % 6}`}><Icon name={ANAT_ICONS[i]} size={20} /></span><span className="num">{String(i + 1).padStart(2, "0")}</span></div><b>{t}</b><p className="muted">{d}</p></div>)}</div>
        </div>
      </section>

      <section className="dark sec">
        <div className="wrap split">
          <div data-reveal>
            <Eyebrow>Multiple agents</Eyebrow>
            <H2>Agents cooperate through <span className="hl">controlled workflows.</span></H2>
          </div>
          <div data-reveal style={{ "--d": "100ms" }}>
            <p className="lede" style={{ marginBottom: 24 }}>Agents don't decide on their own what another agent should do. Handoffs are defined in the workflow, so every step is accountable.</p>
            <Ticks items={["POD Collector hands documents to the Document Processor", "Document Processor clears loads for the Invoice Auditor", "Invoice Auditor sends drafts to your billing team for approval"]} />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
