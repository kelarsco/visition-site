import { Link } from "react-router-dom";
import { IMAGES } from "../data/images.js";

/* Resolves a /public path so it works at any route and in any base folder */
export const asset = (p) => import.meta.env.BASE_URL + p.replace(/^\//, "");

export const Arrow = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const Check = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
);

/* Links: internal paths use the router, everything else opens normally */
export function Btn({ to, href, variant = "mint", size, children, arrow, className = "", ...rest }) {
  const cls = `btn btn--${variant} ${size ? "btn--" + size : ""} ${className}`;
  const body = <>{children}{arrow && <Arrow />}</>;
  if (to) return <Link to={to} className={cls} {...rest}>{body}</Link>;
  return <a href={href} className={cls} target="_blank" rel="noopener" {...rest}>{body}</a>;
}

/* The two site-wide calls to action */
export function MainCtas({ start = "Get started", demo = "Book a demo", ghost = true }) {
  return (
    <div className="actions">
      <Btn to="/contact?type=start" arrow>{start}</Btn>
      <Btn to="/contact?type=demo" variant={ghost ? "ghost" : "slate"}>{demo}</Btn>
    </div>
  );
}

export const Eyebrow = ({ children }) => <span className="eyebrow">{children}</span>;

export function SectionHead({ eyebrow, title, text, center, children }) {
  return (
    <div className={`shead ${center ? "shead--center" : ""}`} data-reveal>
      <div>{eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}<h2 className="h2">{title}</h2></div>
      {(text || children) && <div>{text && <p>{text}</p>}{children}</div>}
    </div>
  );
}

/* Image slot: shows your image when IMAGES[name] is set, otherwise a labeled placeholder */
export function ImageSlot({ name, label, ratio = "16/10", alt = "", className = "", style }) {
  const src = IMAGES[name];
  const s = { "--ratio": ratio, ...style };
  if (src) return <div className={`img ${className}`} style={s}><img src={src.startsWith("/") ? asset(src) : src} alt={alt || label} loading="lazy" /></div>;
  return (
    <div className={`img img--empty ${className}`} style={s} role="img" aria-label={`Image placeholder: ${label}`}>
      <div className="img__label">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="3" /><circle cx="9" cy="10" r="2" /><path d="m21 16-5-5-9 9" /></svg>
        <b>{label}</b>
        <span>Image slot · {name}</span>
      </div>
    </div>
  );
}

export function Ticks({ items }) {
  return <ul className="ticks">{items.map((t) => <li key={t}><Check />{t}</li>)}</ul>;
}

/* Closing call-to-action band used at the bottom of most pages */
export function CtaBand({ title, text, eyebrow = "Get started" }) {
  return (
    <section className="dark sec cta">
      <div className="wrap cta__inner" data-reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="h2">{title || <>Name one bottleneck. <span className="hl">We'll build the agent around it.</span></>}</h2>
        <p className="lede">{text || "Tell us where repetitive work piles up in your operation. We'll map the process, show you the agent we'd build, and where your team stays in control."}</p>
        <MainCtas />
      </div>
    </section>
  );
}

/* Simple page hero used on inner pages */
export function PageHero({ eyebrow, title, text, children, aside, theme = "dark" }) {
  return (
    <section className={`${theme} phero`}>
      <div className={`wrap phero__inner ${aside ? "phero__inner--split" : ""}`}>
        <div data-reveal>
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="h1 phero__title">{title}</h1>
          {text && <p className="lede">{text}</p>}
          {children && <div className="phero__extra">{children}</div>}
        </div>
        {aside && <div data-reveal style={{ "--d": "120ms" }}>{aside}</div>}
      </div>
    </section>
  );
}
