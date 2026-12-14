import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../lib/store.js";
import { PageHead } from "./ui.jsx";

export default function Settings() {
  const { user, resetWorkspace, resetAll, logOut } = useApp();
  const nav = useNavigate();
  const p = user.profile;
  const rows = [["Name", user.name], ["Email", user.email], ["Company", p.company], ["Business type", p.bizType], ["Team size", p.teamSize], ["Volume", p.volume], ["Focus areas", p.areas.join(", ")]];
  return (
    <>
      <PageHead title="Settings" text="Your profile and workspace." />
      <div className="cols">
        <section className="card"><div className="card__h"><h2>Profile</h2><Link to="/onboarding" className="textlink">Edit →</Link></div>
          <dl className="dl">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v || "-"}</dd></div>)}</dl></section>
        <div className="stack">
          <section className="card"><div className="card__h"><h2>Workspace</h2></div>
            <p className="muted">{user.workspace.name}. Created {new Date(user.workspace.createdAt).toLocaleDateString()}.</p>
            <button className="btn btn--ghost btn--sm" onClick={() => { resetWorkspace(); nav("/setup"); }}>Re-run workspace setup</button></section>
          <section className="card"><div className="card__h"><h2>Demo data</h2></div>
            <p className="muted">Accounts live only in this browser. Clearing removes all accounts and requests here.</p>
            <div className="actions"><button className="btn btn--ghost btn--sm" onClick={() => { resetAll(); nav("/"); }}>Clear demo data</button><button className="btn btn--slate btn--sm" onClick={() => { logOut(); nav("/"); }}>Log out</button></div></section>
        </div>
      </div>
    </>
  );
}
