import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { SOLUTIONS } from "../data/solutions.js";
import { CONFIG } from "../config.js";
import { Arrow, asset } from "./Ui.jsx";
import { useApp } from "../lib/store.js";

const COMPANY = [
  ["/about", "About", "Our team and methodology"],
  ["/industries", "Industries", "Who we build for"],
  ["/case-studies", "Case studies", "Operational results"],
  ["/workspace", "AI Workspace", "The platform we're building"],
  ["/google-visibility", "Google visibility", "Supporting service"],
];

function Dropdown({ label, items, open, setOpen, id }) {
  const isOpen = open === id;
  return (
    <div className={`dd ${isOpen ? "dd--open" : ""}`} onMouseEnter={() => setOpen(id)} onMouseLeave={() => setOpen(null)}>
      <button className="nav__link" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : id)}>
        {label}<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      <div className="dd__panel">
        {items.map(([to, t, s]) => (
          <Link key={to} to={to} className="dd__item" onClick={() => setOpen(null)}><b>{t}</b><span>{s}</span></Link>
        ))}
      </div>
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [open, setOpen] = useState(null);
  const last = useRef(0);
  const { pathname } = useLocation();
  const { user } = useApp();

  useEffect(() => { setSheet(false); setOpen(null); }, [pathname]);
  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > last.current && y > 500);
      last.current = y;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && (setSheet(false), setOpen(null));
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const sol = [["/solutions", "All solutions", "Overview by department"], ...SOLUTIONS.map((s) => [`/solutions/${s.slug}`, s.name, s.tasks[0]])];

  return (
    <header className={`nav dark ${scrolled ? "nav--scrolled" : ""} ${hidden && !sheet ? "nav--hidden" : ""} ${sheet ? "nav--open" : ""}`}>
      <div className="nav__bar">
        <Link to="/" className="nav__brand" aria-label="Visition home"><img src={asset("/assets/visition-logo.png")} alt="Visition" width="709" height="180" /></Link>
        <nav className="nav__links" aria-label="Main">
          <Dropdown id="sol" label="Solutions" items={sol} open={open} setOpen={setOpen} />
          <NavLink to="/agents" className="nav__link">AI Agents</NavLink>
          <NavLink to="/workflows" className="nav__link">Workflows</NavLink>
          <NavLink to="/integrations" className="nav__link">Integrations</NavLink>
          <NavLink to="/resources" className="nav__link">Resources</NavLink>
          <Dropdown id="co" label="Company" items={COMPANY} open={open} setOpen={setOpen} />
        </nav>
        <div className="nav__right">
          <Link to="/contact?type=demo" className="nav__demo">Book a demo</Link>
          {user ? <Link to="/app" className="btn btn--mint btn--sm">Dashboard</Link> : <><Link to="/login" className="nav__demo">Log in</Link><Link to="/signup" className="btn btn--mint btn--sm">Get started</Link></>}
          <button className="nav__toggle" aria-label={sheet ? "Close menu" : "Open menu"} aria-expanded={sheet} onClick={() => setSheet(!sheet)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">{sheet ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}</svg>
          </button>
        </div>
      </div>
      <div className="nav__sheet">
        {[["/solutions", "Solutions"], ["/agents", "AI Agents"], ["/workflows", "Workflows"], ["/integrations", "Integrations"], ["/industries", "Industries"], ["/case-studies", "Case studies"], ["/resources", "Resources"], ["/about", "About"], ["/workspace", "AI Workspace"]].map(([to, t]) => (
          <NavLink key={to} to={to}>{t}</NavLink>
        ))}
        <div className="nav__sheetcta">
          <Link to="/contact?type=demo" className="btn btn--ghost">Book a demo</Link>
          {user ? <Link to="/app" className="btn btn--mint">Dashboard</Link> : <Link to="/signup" className="btn btn--mint">Get started</Link>}
        </div>
        {!user && <Link to="/login" className="nav__loginlink">Log in</Link>}
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer dark">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <img src={asset("/assets/visition-logo.png")} alt="Visition" width="709" height="180" loading="lazy" />
            <p>AI agents built for the way logistics works. Your operations. Your SOPs. Your AI workforce.</p>
            <div className="actions"><Link to="/signup" className="btn btn--mint btn--sm">Get started</Link><Link to="/contact?type=demo" className="btn btn--ghost btn--sm">Book a demo</Link></div>
          </div>
          <div><h4>Solutions</h4>{SOLUTIONS.map((s) => <Link key={s.slug} to={`/solutions/${s.slug}`}>{s.name}</Link>)}</div>
          <div><h4>Product</h4><Link to="/agents">AI Agents</Link><Link to="/workflows">Workflows</Link><Link to="/integrations">Integrations</Link><Link to="/workspace">AI Workspace</Link></div>
          <div><h4>Company</h4><Link to="/about">About</Link><Link to="/industries">Industries</Link><Link to="/case-studies">Case studies</Link><Link to="/resources">Resources</Link><Link to="/contact">Contact</Link></div>
          <div><h4>Also</h4><Link to="/google-visibility">Google visibility</Link><a href={CONFIG.whatsapp} target="_blank" rel="noopener">WhatsApp</a><a href={`mailto:${CONFIG.email}`}>Email</a><a href={CONFIG.linkedin} target="_blank" rel="noopener">LinkedIn</a></div>
        </div>
        <div className="footer__bottom"><span>© {new Date().getFullYear()} Visition</span><span>AI systems for logistics</span></div>
      </div>
    </footer>
  );
}

/* Scrolls to the top on page change and fades sections in as they scroll into view */
export function usePageEffects() {
  const { key } = useLocation();
  // Jump to the top instantly (no smooth scrolling) before the new page paints
  useLayoutEffect(() => {
    const el = document.documentElement;
    el.classList.add("js-reveal");
    // behavior: "instant" overrides the CSS smooth-scroll so the new page simply starts at the top
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [key]);
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]:not(.in), [data-split]:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [key]);
}

export default function Layout() {
  usePageEffects();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  );
}

export { Arrow };
