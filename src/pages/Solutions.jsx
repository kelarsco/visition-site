import { CtaBand, ImageSlot, MainCtas, PageHero, SectionHead } from "../components/Ui.jsx";
import { SOLUTIONS } from "../data/solutions.js";
import { SolutionCard } from "../components/Visuals.jsx";

export default function Solutions() {
  return (
    <>
      <PageHero eyebrow="Solutions" title={<>AI agents for every <span className="hl">operational department.</span></>} text="Logistics companies are organized by department, so our solutions are too. Each one solves a department-level problem with agents assigned to specific responsibilities." aside={<ImageSlot name="solutions-hero" label="Operations team or dashboard" ratio="5/4" />}>
        <MainCtas />
      </PageHero>

      <section className="light sec bridge-dark tint-mint">
        <div className="wrap">
          <SectionHead eyebrow="Six departments" title={<>Start with one bottleneck. <span className="dim">Expand from there.</span></>} text="Pick the department where repetitive work hurts most. Each solution has its own SOP, tools and approval points." />
          <div className="grid g3">{SOLUTIONS.map((s, i) => <SolutionCard key={s.slug} s={s} i={i} num={String(i + 1).padStart(2, "0")} />)}</div>
        </div>
      </section>

      <CtaBand title={<>Not sure where to start? <span className="hl">We'll find the bottleneck.</span></>} />
    </>
  );
}
