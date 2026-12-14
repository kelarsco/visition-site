import { Link } from "react-router-dom";
import { Btn, CtaBand, Eyebrow, ImageSlot, MainCtas, SectionHead, Ticks, Arrow, H1, H2 } from "../components/Ui.jsx";
import { AgentCard, HeroConsole, SolutionCard, SystemsHub, WorkflowDemo } from "../components/Visuals.jsx";
import { Icon } from "../components/Icons.jsx";
import { SOLUTIONS } from "../data/solutions.js";
import { AGENTS } from "../data/agents.js";

const PROBLEMS = [
  ["file-text", "Retyping load details", "Rate cons and tenders copied from email into the TMS, one field at a time."],
  ["file-check", "Chasing paperwork", "Calls and texts to drivers for missing PODs, BOLs and unreadable photos."],
  ["phone", "Check calls", "Asking every driver where they are, then forwarding the answer to customers."],
  ["mail", "Carrier outreach", "Emailing the same lane to a dozen carriers and copying rates into a sheet."],
  ["receipt", "Billing checks", "Matching every invoice against the rate con before anything goes out."],
  ["shield", "Compliance follow-ups", "Insurance certificates and onboarding documents that expire on their own schedule."],
];

export default function Home() {
  return (
    <>
      {/* 1. Hero */}
      <section className="dark hero">
        <div className="hero__glow" aria-hidden="true" />
        <div className="wrap hero__grid">
          <div>
            <div data-reveal><Eyebrow>Visition · Logistics AI systems</Eyebrow></div>
            <H1>Your logistics operations deserve an <span className="hl">AI workforce.</span></H1>
            <p className="lede" data-reveal style={{ "--d": "260ms" }}>We build custom AI agents that execute repetitive logistics tasks, follow your SOPs, and work alongside your existing systems.</p>
            <div className="chips hero__chips" data-reveal style={{ "--d": "340ms" }}><span className="chip">SOP-driven AI agents</span><span className="chip">Custom workflows</span><span className="chip">Human-supervised</span></div>
            <div data-reveal style={{ "--d": "420ms" }}><MainCtas start="Get started" /></div>
          </div>
          <div data-reveal style={{ "--d": "140ms" }}><HeroConsole /></div>
        </div>
        <div className="wrap hero__pillars">
          {[["01", "Understand operations", "We map how work actually moves through your team."], ["02", "Build AI agents", "Each agent gets one clear responsibility and your rules."], ["03", "Execute SOPs", "Agents do the routine work. People approve what matters."]].map(([n, t, d], i) => (
            <div key={n} data-reveal style={{ "--d": `${i * 80}ms` }}><span className="num num--accent">{n}</span><b>{t}</b><p>{d}</p></div>
          ))}
        </div>
      </section>

      {/* 2. Operational problems */}
      <section className="light sec bridge-dark">
        <div className="wrap">
          <SectionHead eyebrow="The problem" title={<>Your team runs freight. <span className="dim">Not inboxes and spreadsheets.</span></>} text="Every logistics team carries the same hidden workload: repetitive tasks that must happen on every load, and that pull skilled people away from the work only they can do." />
          <div className="grid g3">
            {PROBLEMS.map(([ic, t, d], i) => (
              <article key={t} className="card prob" data-reveal style={{ "--d": `${(i % 3) * 70}ms` }}>
                <div className="prob__top"><span className={`ictile tint${i % 6}`}><Icon name={ic} size={22} /></span><span className="num">{String(i + 1).padStart(2, "0")}</span></div>
                <h3>{t}</h3><p className="muted">{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What we build */}
      <section className="dark sec bridge-light glow-a">
        <div className="wrap">
          <SectionHead eyebrow="What we build" title={<>Digital workers with <span className="hl">one job each.</span></>} text="An agent is an individual worker assigned to a specific responsibility. It knows your SOP, uses only the tools you approve, and escalates when it should.">
            <Link to="/agents" className="textlink" style={{ marginTop: 18 }}>See all agents <Arrow size={14} /></Link>
          </SectionHead>
          <div className="grid g3">
            {AGENTS.slice(0, 6).map((a, i) => <AgentCard key={a.slug} a={a} i={i} />)}
          </div>
        </div>
      </section>

      {/* 4. Live workflow demonstration */}
      <section className="dark dark--deep sec glow-b">
        <div className="wrap">
          <SectionHead eyebrow="Live workflow" title={<>Watch an agent <span className="hl">run an SOP.</span></>} text="The missing-POD process, step by step: where the agent acts, where it decides, and where it hands over to your team. Click any step.">
            <Link to="/workflows" className="textlink" style={{ marginTop: 18 }}>How we design workflows <Arrow size={14} /></Link>
          </SectionHead>
          <div data-reveal><WorkflowDemo /></div>
        </div>
      </section>

      {/* 5. Solutions by department */}
      <section className="light sec bridge-dark tint-mint">
        <div className="wrap">
          <SectionHead eyebrow="Solutions by department" title={<>Organized around how <span className="hl">logistics</span> actually works.</>} text="Six operational departments, each with agents built for its daily work.">
            <Link to="/solutions" className="textlink" style={{ marginTop: 18 }}>All solutions <Arrow size={14} /></Link>
          </SectionHead>
          <div className="grid g3">
            {SOLUTIONS.map((s, i) => <SolutionCard key={s.slug} s={s} i={i} num={String(i + 1).padStart(2, "0")} />)}
          </div>
        </div>
      </section>

      {/* 6. How Visition works */}
      <section className="light light--alt sec fade-cream">
        <div className="wrap">
          <SectionHead eyebrow="How Visition works" title={<>From your process <span className="dim">to a working agent.</span></>} text="We don't sell a generic bot. Every agent is designed around one company's operations, rules and approvals." />
          <ol className="steps5">
            {[["Process mapping", "We sit with your team and document how the work really happens, including the exceptions."], ["Agent design", "We define the agent's role, inputs, outputs, permissions and escalation rules."], ["Integration", "We connect the agent to the tools it needs, and nothing else."], ["Testing", "The agent runs alongside your team on real work before it acts on its own."], ["Deployment", "It goes live with human approval points, activity logs and ongoing monitoring."]].map(([t, d], i) => (
              <li key={t} data-reveal style={{ "--d": `${i * 60}ms` }}><span className="steps5__n">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Existing systems */}
      <section className="light sec fade-cream-rev">
        <div className="wrap split">
          <div data-reveal>
            <Eyebrow>Existing systems</Eyebrow>
            <H2>Your systems stay. <span className="hl">Your agents work with them.</span></H2>
            <p className="lede" style={{ margin: "22px 0 30px" }}>Agents work through the TMS, email, load boards and messaging tools your team already uses. No rip-and-replace, no new screens for your drivers.</p>
            <Btn to="/integrations" variant="slate" arrow>See integrations</Btn>
          </div>
          <div data-reveal style={{ "--d": "120ms" }}><SystemsHub /></div>
        </div>
      </section>

      {/* 8. Case studies */}
      <section className="dark sec bridge-light glow-b">
        <div className="wrap split split--wide">
          <ImageSlot name="home-product" label="Product or operations photo" ratio="4/3" />
          <div data-reveal>
            <Eyebrow>Case studies</Eyebrow>
            <H2>Results we'll <span className="hl">show, not claim.</span></H2>
            <p className="lede" style={{ margin: "22px 0 26px" }}>Our first pilots are running now. Each case study will follow the same format, with verified numbers from the client.</p>
            <div className="csfmt">{["Problem", "Solution", "Workflow", "Results"].map((x, i) => <span key={x}><b>{String(i + 1).padStart(2, "0")}</b>{x}</span>)}</div>
            <Btn to="/case-studies" variant="ghost" arrow>See the format</Btn>
          </div>
        </div>
      </section>

      {/* 9. Google visibility (supporting) */}
      <section className="light sec--tight">
        <div className="wrap gv">
          <div><Eyebrow>Also from Visition</Eyebrow><h3 className="h3">Google visibility for logistics businesses.</h3></div>
          <p className="muted">Google Business Profile recovery, Maps visibility, review management and websites that turn searches into quote requests.</p>
          <Btn to="/google-visibility" variant="ghost" arrow>Learn more</Btn>
        </div>
      </section>

      {/* Collaborative future */}
      <section className="dark dark--deep sec glow-a">
        <div className="wrap split">
          <div data-reveal>
            <Eyebrow>Where this is going</Eyebrow>
            <H2>The future of logistics operations is <span className="hl">collaborative.</span></H2>
            <p className="lede" style={{ margin: "22px 0 26px" }}>People and AI agents working together through one connected operational system. We're building the Visition AI Workspace so you can manage your agents, SOPs and approvals in one place.</p>
            <Ticks items={["Start with one agent", "Add connected agents as you grow", "Keep humans in control of every important decision"]} />
            <div style={{ marginTop: 30 }}><Btn to="/workspace" variant="ghost" arrow>Preview the AI Workspace</Btn></div>
          </div>
          <div data-reveal style={{ "--d": "120ms" }}><ImageSlot name="home-team-ops" label="Your team at work" ratio="4/5" /></div>
        </div>
      </section>

      {/* 10. Final CTA */}
      <CtaBand />
    </>
  );
}
