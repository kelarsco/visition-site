import { Link, useParams } from "react-router-dom";
import { Btn, CtaBand, Eyebrow, ImageSlot, MainCtas, PageHero, SectionHead, Ticks } from "../components/Ui.jsx";
import { AgentCard } from "../components/Visuals.jsx";
import { SOLUTIONS, solutionBySlug } from "../data/solutions.js";
import { agentBySlug } from "../data/agents.js";
import NotFound from "./NotFound.jsx";

export default function SolutionDetail() {
  const { slug } = useParams();
  const s = solutionBySlug(slug);
  if (!s) return <NotFound />;
  const idx = SOLUTIONS.indexOf(s);
  const next = SOLUTIONS[(idx + 1) % SOLUTIONS.length];

  return (
    <>
      <PageHero eyebrow={`Solution ${String(idx + 1).padStart(2, "0")} · ${s.name}`} title={s.title} text={s.tagline + " " + s.summary} aside={<ImageSlot name={`solution-${s.slug}`} label={`${s.name} image`} ratio="5/4" />}>
        <div className="chips" style={{ marginBottom: 28 }}>{s.tasks.map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <MainCtas start={`Build this solution`} />
      </PageHero>

      {/* 1 + 2: problem and manual process */}
      <section className="light sec">
        <div className="wrap split split--top">
          <div data-reveal>
            <Eyebrow>01 · The operational problem</Eyebrow>
            <p className="bigtext">{s.problem}</p>
          </div>
          <div className="card" data-reveal style={{ "--d": "100ms" }}>
            <Eyebrow>02 · The manual process today</Eyebrow>
            <ol className="olist">{s.manual.map((m, i) => <li key={m}><span className="num">{i + 1}</span>{m}</li>)}</ol>
          </div>
        </div>
      </section>

      {/* 3 + 4: SOP and actions */}
      <section className="dark sec">
        <div className="wrap">
          <SectionHead eyebrow="03 · The SOP the agent follows" title={<>Your process, <span className="hl">written down and executed.</span></>} text="An example SOP. In your build, every step, rule and exception comes from your team." />
          <div className="split split--top">
            <ol className="soplist" data-reveal>
              {s.sop.map((x, i) => <li key={x}><span>{String(i + 1).padStart(2, "0")}</span>{x}</li>)}
            </ol>
            <div className="card" data-reveal style={{ "--d": "100ms" }}>
              <Eyebrow>04 · What the agent can do</Eyebrow>
              <Ticks items={s.actions} />
            </div>
          </div>
        </div>
      </section>

      {/* 5 + 6 + 7: tools, approvals, improvement */}
      <section className="light sec">
        <div className="wrap grid g3">
          <div className="card" data-reveal>
            <Eyebrow>05 · Tools it connects to</Eyebrow>
            <div className="chips">{s.tools.map((t) => <span key={t} className="chip">{t}</span>)}</div>
            <p className="muted small" style={{ marginTop: 18 }}>Exact connections are confirmed in your assessment. <Link to="/integrations" className="ul">See integration status</Link></p>
          </div>
          <div className="card card--slate" data-reveal style={{ "--d": "70ms" }}>
            <Eyebrow>06 · Where humans approve</Eyebrow>
            <Ticks items={s.approvals} />
          </div>
          <div className="card" data-reveal style={{ "--d": "140ms" }}>
            <Eyebrow>07 · Expected improvement</Eyebrow>
            <Ticks items={s.improvements} />
            <p className="note" style={{ marginTop: 18 }}>Measured per client during the pilot</p>
          </div>
        </div>
      </section>

      <section className="light light--alt sec">
        <div className="wrap">
          <SectionHead eyebrow="Agents in this solution" title="The workers assigned to it." />
          <div className="grid g3">{s.agents.map((a, i) => <AgentCard key={a} a={agentBySlug(a)} i={i} />)}</div>
          <div className="nextsol" data-reveal>
            <span className="faint">Next solution</span>
            <Btn to={`/solutions/${next.slug}`} variant="ghost" arrow>{next.title}</Btn>
          </div>
        </div>
      </section>

      {/* 8: CTA */}
      <CtaBand eyebrow="08 · Build it" title={<>Build your <span className="hl">{s.name.toLowerCase()}</span> agents.</>} text="We'll map your current process, show you the agent we'd build and where your team approves, before anything goes live." />
    </>
  );
}
