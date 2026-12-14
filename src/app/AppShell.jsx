import { useEffect, useState } from "react";
import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import { Icon } from "../components/Icons.jsx";
import { asset } from "../components/Ui.jsx";
import { nextRoute, useApp } from "../lib/store.js";
import { SimProvider } from "./sim.jsx";
import { CONFIG } from "../config.js";

const NAV = [
  ["/app", "Overview", "grid", true],
  ["/app/agents", "My agents", "bot"],
  ["/app/browse", "Browse agents", "search"],
  ["/app/builder", "Request an agent", "sparkles"],
  ["/app/workflows", "Workflows", "route"],
  ["/app/requests", "Requests & quotes", "inbox"],
  ["/app/learn", "Learn", "book"],
  ["/app/settings", "Settings", "sliders"],
];

export default function AppShell() {
  const { user, logOut } = useApp();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const nav = useNavigate();
  useEffect(() => { setOpen(false); window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname]);

  if (!user) return <Navigate to="/signup" replace />;
  if (!user.profile || !user.workspace) return <Navigate to={nextRoute(user)} replace />;

  const initials = user.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <SimProvider>
      <div className={`app ${open ? "app--open" : ""}`}>
        <aside className="side dark">
          <Link to="/" className="side__brand"><img src={asset("/assets/visition-logo.png")} alt="Visition" width="709" height="180" /></Link>
          <div className="side__ws"><i>{(user.profile.company || "W")[0]}</i><div><b>{user.workspace.name}</b><small>{user.profile.bizType}</small></div></div>
          <nav className="side__nav" aria-label="Workspace">
            {NAV.map(([to, label, ic, end]) => (
              <NavLink key={to} to={to} end={end} className="side__link"><Icon name={ic} size={18} />{label}{to === "/app/requests" && user.requests.length > 0 && <em>{user.requests.length}</em>}</NavLink>
            ))}
          </nav>
          <div className="side__bottom">
            <a className="side__link" href={CONFIG.bookingUrl} target="_blank" rel="noopener"><Icon name="phone" size={18} />Book a call</a>
            <Link className="side__link" to="/"><Icon name="home" size={18} />Back to website</Link>
            <button className="side__link" onClick={() => { logOut(); nav("/"); }}><Icon name="logout" size={18} />Log out</button>
            <div className="side__user"><span>{initials}</span><div><b>{user.name}</b><small>{user.email}</small></div></div>
          </div>
        </aside>
        <div className="app__scrim" onClick={() => setOpen(false)} />
        <div className="app__main light">
          <header className="topbar">
            <button className="topbar__menu" aria-label="Menu" onClick={() => setOpen(!open)}><Icon name={open ? "x" : "menu"} size={20} /></button>
            <div className="topbar__t"><small>{user.workspace.name}</small></div>
            <span className="tag">Demo workspace</span>
            <Link to="/app/builder" className="btn btn--slate btn--sm"><Icon name="plus" size={15} stroke={2.4} />New request</Link>
          </header>
          <div className="app__page"><Outlet /></div>
        </div>
      </div>
    </SimProvider>
  );
}
