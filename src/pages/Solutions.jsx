import { Link } from "react-router-dom";
import { Arrow, CtaBand, ImageSlot, MainCtas, PageHero, SectionHead } from "../components/Ui.jsx";
import { SOLUTIONS } from "../data/solutions.js";
import { agentBySlug } from "../data/agents.js";

export default function Solutions() {
  return (
    <>
      <PageHero eyebrow="Solutions" title={<>AI agents for every <span className="hl">operational department.</span></>} text="Logistics companies are organized by department, so our solutions are too. Each one solves a department-level problem with agents assigned to specific responsibilities." aside={<ImageSlot name="solutions-hero" label="Operations team or dashboard" ratio="5/4" />}>
        <MainCtas />
      </PageHero>

      <section className="light sec">
        <div className="wrap">
          <SectionHead eyebrow="Six departments" title={<>Start with one bottleneck. <span className="dim">Expand from there.</span></>} text="Pick the department where repetitive work hurts most. Each solution has its own SOP, tools and approval points." />
          <div className="sollist">
            {SOLUTIONS.map((s, i) => (
              <Link to={`/solutions/${s.slug}`} key={s.slug} className="solrow" data-reveal>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <div className="solrow__main"><h3 className="h3">{s.title}</h3><p className="muted">{s.tagline}</p></div>
                <ul className="solrow__tasks">{s.tasks.map((t) => <li key={t}>{t}</li>)}</ul>
                <div className="solrow__agents">
                  <small className="faint">Agents</small>
                  {s.agents.map((a) => <span key={a} className="chip">{agentBySlug(a).name}</span>)}
                </div>
                <span className="solrow__go"><Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={<>Not sure where to start? <span className="hl">We'll find the bottleneck.</span></>} />
    </>
  );
}
