import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check } from "../components/Ui.jsx";
import { nextRoute, useApp } from "../lib/store.js";

const PERKS = ["A workspace set up around how your team works", "Browse and add AI agents to see how they run", "Describe any task to our assistant and get a custom quote", "Everything in one dashboard, no new tools to learn"];

export default function Auth({ initial = "signup" }) {
  const [mode, setMode] = useState(initial);
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const nav = useNavigate();
  const { user, signUp, logIn } = useApp();
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  // Already signed in: carry on from where they left off
  useEffect(() => { if (user) nav(nextRoute(user), { replace: true }); }, []); // eslint-disable-line

  const submit = (e) => {
    e.preventDefault();
    const u = mode === "signup" ? signUp({ name: f.name, email: f.email }) : logIn({ email: f.email });
    nav(nextRoute(u));
  };

  return (
    <div className="auth wrap">
      <div className="auth__pitch" data-reveal>
        <span className="eyebrow">Visition workspace</span>
        <h1 className="h1 auth__h1">{mode === "signup" ? <>Create your <span className="hl">AI workspace.</span></> : <>Welcome <span className="hl">back.</span></>}</h1>
        <p className="lede">{mode === "signup" ? "Tell us how you work and we'll build a workspace around it in about a minute." : "Log in to see your agents, requests and quotes."}</p>
        <ul className="ticks auth__perks">{PERKS.map((p) => <li key={p}><Check />{p}</li>)}</ul>
      </div>
      <form className="auth__card light" onSubmit={submit} data-reveal style={{ "--d": "100ms" }}>
        <div className="seg" role="tablist">
          <button type="button" role="tab" aria-selected={mode === "signup"} className={mode === "signup" ? "on" : ""} onClick={() => setMode("signup")}>Sign up</button>
          <button type="button" role="tab" aria-selected={mode === "login"} className={mode === "login" ? "on" : ""} onClick={() => setMode("login")}>Log in</button>
        </div>
        {mode === "signup" && <label>Full name<input value={f.name} onChange={set("name")} required autoComplete="name" placeholder="Jane Okafor" /></label>}
        <label>Work email<input type="email" value={f.email} onChange={set("email")} required autoComplete="email" placeholder="you@company.com" /></label>
        <label>Password<input type="password" value={f.password} onChange={set("password")} autoComplete="off" placeholder="Anything works in demo mode" /></label>
        <button className="btn btn--slate btn--block" type="submit">{mode === "signup" ? "Create workspace" : "Log in"}</button>
        <p className="auth__note">Demo mode: no verification and no password check. <Link to="/contact?type=demo" className="ul">Prefer to talk first? Book a demo</Link></p>
      </form>
    </div>
  );
}
