import { Link, useParams } from "react-router-dom";
import { CtaBand, Eyebrow, MainCtas, PageHero, Ticks } from "../components/Ui.jsx";
import { AGENTS, agentBySlug } from "../data/agents.js";
import { solutionBySlug } from "../data/solutions.js";
import NotFound from "./NotFound.jsx";

const KIND = { check: "Checked", action: "Action", done: "Done", flag: "To human" };

export default function AgentDetail() {
  const { slug } = useParams();
  const a = agentBySlug(slug);
  if (!a) return <NotFound />;
  const sol = solutionBySlug(a.solution);
  const others = AGENTS.filter((x) => x.slug !== a.slug).slice(0, 3);

  const profile = (
    <div className="aprof">
      <div className="aprof__head"><span className="acard__av">{a.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span><div><b>{a.name}</b><small>{a.role}</small></div><span className="tag tag--mint">Agent profile</span></div>
      <dl>
        <div><dt>Department</dt><dd><Link to={`/solutions/${sol.slug}`} className="ul">{sol.name}</Link></dd></div>
        <div><dt>Runs on</dt><dd>Your approved SOP</dd></div>
        <div><dt>Tools</dt><dd>{a.tools.join(", ")}</dd></div>
        <div><dt>Final say</dt><dd>Your team</dd></div>
      </dl>
    </div>
  );

  return (
    <>
      <PageHero eyebrow={<><Link to="/agents">AI Agents</Link> · Profile</>} title={a.name} text={a.job} aside={profile}>
        <MainCtas start="Deploy this agent" />
      </PageHero>

      <section className="light sec">
        <div className="wrap grid g2">
          <div className="card" data-reveal><Eyebrow>Inputs</Eyebrow><Ticks items={a.inputs} /></div>
          <div className="card" data-reveal style={{ "--d": "80ms" }}><Eyebrow>Outputs</Eyebrow><Ticks items={a.outputs} /></div>
        </div>
      </section>

      <section className="dark sec">
        <div className="wrap split split--top">
          <div data-reveal>
            <Eyebrow>SOP and instructions</Eyebrow>
            <h2 className="h2" style={{ marginBottom: 28 }}>How it <span className="hl">does the job.</span></h2>
            <ol className="soplist">{a.sop.map((x, i) => <li key={x}><span>{String(i + 1).padStart(2, "0")}</span>{x}</li>)}</ol>
          </div>
          <div className="stack" data-reveal style={{ "--d": "100ms" }}>
            <div className="card"><Eyebrow>Connected tools</Eyebrow><div className="chips">{a.tools.map((t) => <span className="chip" key={t}>{t}</span>)}</div></div>
            <div className="card"><Eyebrow>Permissions</Eyebrow><Ticks items={a.permissions} /></div>
            <div className="card card--amber"><Eyebrow>Escalates to your team when</Eyebrow><Ticks items={a.escalation} /></div>
          </div>
        </div>
      </section>

      <section className="light sec">
        <div className="wrap split split--top">
          <div data-reveal>
            <Eyebrow>Activity history</Eyebrow>
            <h2 className="h2">Every action, <span className="hl">on the record.</span></h2>
            <p className="lede" style={{ marginTop: 20 }}>Each agent keeps a complete activity log, so you can see what it did, when, and why.</p>
          </div>
          <div className="log" data-reveal style={{ "--d": "100ms" }}>
            <div className="log__h"><b>{a.name}</b><span className="note">Sample log</span></div>
            {a.activity.map(([t, x, k]) => <div key={t + x} className="log__r"><time>{t}</time><span>{x}</span><em className={`tag ${k === "flag" ? "tag--amber" : "tag--mint"}`}>{KIND[k]}</em></div>)}
          </div>
        </div>
      </section>

      <section className="light light--alt sec--tight">
        <div className="wrap">
          <Eyebrow>Other agents</Eyebrow>
          <div className="grid g3" style={{ marginTop: 10 }}>{others.map((o) => <Link key={o.slug} to={`/agents/${o.slug}`} className="card mini"><b>{o.name}</b><span className="muted">{o.role}</span></Link>)}</div>
        </div>
      </section>
      <CtaBand title={<>Put a <span className="hl">{a.name}</span> to work.</>} />
    </>
  );
}
