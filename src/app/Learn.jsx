import { Link } from "react-router-dom";
import { SOLUTIONS } from "../data/solutions.js";
import { CONFIG } from "../config.js";
import { Icon, SOLUTION_ICON } from "../components/Icons.jsx";
import { PageHead } from "./ui.jsx";

const FAQ = [
  ["How does an agent start working?", "We map your SOP, connect your tools with read-only access first, test on past data, then go live on a small slice with human approval on."],
  ["What does it cost?", "Pricing depends on scope. Send a request and our team replies with a custom quote."],
  ["Does the agent decide things alone?", "Only what you allow. Approval points are part of every agent we build."],
  ["Is the data in this demo real?", "No. Agent activity here is sample data so you can see how monitoring works."],
];

export default function Learn() {
  return (
    <>
      <PageHead title="Learn" text="What we build, how it works, and where to start." />
      <div className="grid3">
        {SOLUTIONS.map((s, i) => (
          <Link key={s.slug} to={`/solutions/${s.slug}`} className="card agc">
            <span className={`ictile tint${i % 6}`}><Icon name={SOLUTION_ICON[s.slug] || "layers"} size={22} /></span>
            <h3>{s.name}</h3><p className="muted">{s.tagline}</p><span className="textlink">Read more →</span>
          </Link>
        ))}
      </div>
      <div className="cols" style={{ marginTop: 20 }}>
        <section className="card"><div className="card__h"><h2>Common questions</h2></div>
          {FAQ.map(([q, a]) => <details className="faq" key={q}><summary>{q}</summary><p className="muted">{a}</p></details>)}
        </section>
        <section className="card"><div className="card__h"><h2>Talk to us</h2></div>
          <p className="muted">Prefer to talk it through? Book a call or message the team.</p>
          <div className="actions"><a className="btn btn--slate btn--sm" href={CONFIG.bookingUrl} target="_blank" rel="noopener">Book a call</a><a className="btn btn--ghost btn--sm" href={CONFIG.whatsapp} target="_blank" rel="noopener">WhatsApp</a></div>
          <p style={{ marginTop: 16 }}><Link to="/workflows" className="textlink">How it works →</Link></p>
        </section>
      </div>
    </>
  );
}
