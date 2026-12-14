import { Link } from "react-router-dom";
import { Icon } from "../components/Icons.jsx";
import { CONFIG } from "../config.js";
import { useApp } from "../lib/store.js";
import { Empty, PageHead } from "./ui.jsx";

const STAGES = ["Submitted", "Scoping", "Quote ready", "Approved", "Building", "Live"];

export default function Requests() {
  const { user, removeRequest } = useApp();
  const mail = (r) => `mailto:${CONFIG.email}?subject=${encodeURIComponent(`${r.id}: ${r.title}`)}&body=${encodeURIComponent(`From ${user.name} (${user.profile.company})\n\n${JSON.stringify(r.payload, null, 2)}`)}`;
  return (
    <>
      <PageHead title="Requests & quotes" text="Everything you've asked our team to build, and where it stands.">
        <Link to="/app/builder" className="btn btn--slate btn--sm"><Icon name="plus" size={15} stroke={2.4} />New request</Link>
      </PageHead>
      {user.requests.length === 0 ? <div className="card"><Empty icon="inbox" title="No requests yet" text="Describe an agent or workflow and our team will scope it and send a quote."><Link to="/app/builder" className="btn btn--slate btn--sm">Request an agent</Link></Empty></div> : (
        <div className="stack">
          {user.requests.map((r) => {
            const at = STAGES.indexOf(r.status);
            return (
              <article className="card req" key={r.id}>
                <div className="card__h"><div><small className="faint">{r.id} · {r.type === "workflow" ? "Workflow" : "Agent"} · {new Date(r.createdAt).toLocaleDateString()}</small><h3>{r.title}</h3></div><span className="tag tag--mint">{r.status}</span></div>
                <p className="muted">{r.area}{r.summary ? ` · ${r.summary}` : ""}</p>
                <ol className="tl">{STAGES.map((s, i) => <li key={s} className={i <= at ? "on" : ""}><i />{s}</li>)}</ol>
                <details className="quote">
                  <summary>Sample quote format</summary>
                  <p className="muted small">Format preview only. Amounts are set by our team after scoping.</p>
                  <table><tbody>
                    <tr><td>Agent mapping and SOP design</td><td>TBD</td></tr>
                    <tr><td>Integrations setup</td><td>TBD</td></tr>
                    <tr><td>Testing and pilot</td><td>TBD</td></tr>
                    <tr><td>Monthly run and support</td><td>TBD</td></tr>
                  </tbody></table>
                </details>
                <div className="actions"><a className="btn btn--ghost btn--sm" href={mail(r)}><Icon name="mail" size={15} />Email to team</a><button className="btn btn--ghost btn--sm" onClick={() => removeRequest(r.id)}><Icon name="trash" size={15} />Delete</button></div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
