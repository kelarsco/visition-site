import { Link } from "react-router-dom";
import { Btn, CtaBand, Eyebrow, ImageSlot, MainCtas, PageHero, SectionHead, H2 } from "../components/Ui.jsx";
import { Icon } from "../components/Icons.jsx";
import { CONFIG } from "../config.js";

const PRINCIPLES = [
  ["Operations first", "Understand the actual work happening inside freight companies before building anything."],
  ["SOP-driven intelligence", "Agents are built around documented processes, rules, exceptions and approval requirements."],
  ["Custom-built systems", "Each company gets agents configured around its own operations, not a generic template."],
  ["Human-supervised execution", "Agents handle repetitive tasks. Your people keep control of the decisions that matter."],
];
const METHOD = ["Understand operations", "Map the SOP", "Design the agent", "Integrate and test", "Deploy and monitor"];

export default function About() {
  return (
    <>
      <PageHero eyebrow="About Visition" title={<>A team of {CONFIG.teamSize}, <span className="hl">building AI for logistics.</span></>} text={`Visition is a logistics AI systems company. We are a team of ${CONFIG.teamSize} people working across the globe, building agents that take repetitive operational work off logistics teams.`} aside={<ImageSlot name="about-hero" label="Team or office image" ratio="5/4" />}>
        <MainCtas />
      </PageHero>

      <section className="light sec">
        <div className="wrap split split--top">
          <div data-reveal>
            <Eyebrow>Mission</Eyebrow>
            <H2>Let logistics teams focus on logistics.</H2>
          </div>
          <div data-reveal style={{ "--d": "100ms" }}>
            <p className="bigtext">Logistics companies are not short of skilled people. They are short of time. We build AI agents that execute the repetitive work, such as documents, follow-ups, check calls and billing checks, so those people can run freight.</p>
            <p className="muted" style={{ marginTop: 18 }}>Visition is part of the ELURSH SBS family of companies. Google visibility remains a supporting service for logistics businesses that need it.</p>
          </div>
        </div>
      </section>

      <section className="dark sec">
        <div className="wrap">
          <SectionHead eyebrow="What we believe" title={<>Four principles <span className="hl">behind every build.</span></>} />
          <div className="grid g4">{PRINCIPLES.map(([t, d], i) => <article key={t} className="card" data-reveal style={{ "--d": `${i * 60}ms` }}><div className="prob__top"><span className={`ictile tint${i % 6}`}><Icon name={["search", "file-text", "layers", "users"][i]} size={20} /></span><span className="num num--accent">{String(i + 1).padStart(2, "0")}</span></div><h3 className="h3s">{t}</h3><p className="muted">{d}</p></article>)}</div>
        </div>
      </section>

      <section className="light sec">
        <div className="wrap">
          <SectionHead eyebrow="Methodology" title="How we work with you." />
          <ol className="steps5 steps5--five">{METHOD.map((m, i) => <li key={m} data-reveal style={{ "--d": `${i * 60}ms` }}><span className="steps5__n">{i + 1}</span><h3>{m}</h3></li>)}</ol>
        </div>
      </section>

      <section className="light light--alt sec">
        <div className="wrap split">
          <ImageSlot name="about-founder" label="Founder photo" ratio="4/5" alt="Ezekiel Edward, founder of Visition" className="img--portrait" />
          <div data-reveal>
            <Eyebrow>Founder</Eyebrow>
            <H2>Ezekiel Edward</H2>
            <p className="lede" style={{ margin: "20px 0 24px" }}>I lead every project and speak with clients directly, from the first operational assessment to the day an agent goes live. Our team handles the hands-on work, so you always know who is doing what.</p>
            <div className="actions"><Btn href={CONFIG.linkedin} variant="ghost" arrow>LinkedIn</Btn><Btn to="/contact?type=demo" variant="slate" arrow>Talk to us</Btn></div>
          </div>
        </div>
      </section>

      <section className="dark sec">
        <div className="wrap">
          <SectionHead eyebrow="The team" title={<>{CONFIG.teamSize} people, <span className="hl">working globally.</span></>} text="We work remotely across time zones, so there is always someone building or monitoring." />
          <ImageSlot name="about-team" label="Team photo or world map" ratio="21/9" />
          <div className="grid g3" style={{ marginTop: 20 }}>
            {["about-culture-1", "about-culture-2", "about-culture-3"].map((n, i) => <ImageSlot key={n} name={n} label={`Culture photo ${i + 1}`} ratio="4/3" />)}
          </div>
        </div>
      </section>

      <section className="light sec--tight">
        <div className="wrap gv"><div><Eyebrow>Join us</Eyebrow><h3 className="h3">Interested in working with us?</h3></div><p className="muted">We're always glad to hear from people with logistics or AI experience.</p><Btn href={`mailto:${CONFIG.email}`} variant="ghost" arrow>Get in touch</Btn></div>
      </section>
      <CtaBand />
    </>
  );
}
