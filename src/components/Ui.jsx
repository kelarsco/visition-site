import { Children, cloneElement, isValidElement, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./Icons.jsx";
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
      <Btn to="/signup" arrow>{start}</Btn>
      <Btn to="/contact?type=demo" variant={ghost ? "ghost" : "slate"}>{demo}</Btn>
    </div>
  );
}


/* ---- Headings that reveal word by word when they scroll into view ---- */
function splitNode(node, ctr) {
  if (typeof node === "string") {
    return node.split(/(\s+)/).map((part) => {
      if (part === "" || /^\s+$/.test(part)) return part;
      const n = ctr.n++;
      return <span className="w" key={"w" + n}><i style={{ "--wi": n }}>{part}</i></span>;
    });
  }
  if (isValidElement(node)) {
    if (node.props.children === undefined) return node;
    return cloneElement(node, undefined, ...Children.toArray(node.props.children).map((c) => splitNode(c, ctr)));
  }
  return node;
}
export function Heading({ as: Tag = "h2", className = "", children, ...rest }) {
  const ctr = { n: 0 };
  return <Tag className={className} data-split {...rest}>{Children.toArray(children).map((c) => splitNode(c, ctr))}</Tag>;
}
export const H1 = ({ className = "", ...p }) => <Heading as="h1" className={`h1 ${className}`} {...p} />;
export const H2 = ({ className = "", ...p }) => <Heading as="h2" className={`h2 ${className}`} {...p} />;

/* Icon that assembles from scattered pixel pieces, bottom to top, then loops */
const COLS = 6, ROWS = 8;
const TILES = Array.from({ length: COLS * ROWS }, (_, i) => {
  const r = Math.floor(i / COLS), c = i % COLS;
  const h = (i * 2654435761) % 1000 / 1000; // stable pseudo-random per tile
  return { r, c, dx: Math.round((h - 0.5) * 70), dy: 30 + Math.round(((h * 7) % 1) * 50), del: (ROWS - 1 - r) * 45 + Math.round(h * 80) };
});
function PixelIcon({ name }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  // Plays when this card scrolls into view; resets when it leaves so it replays on return
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <span ref={ref} className={`px ${on ? "px--go" : ""}`} aria-hidden="true">
      {TILES.map((t, i) => (
        <i key={i} style={{ clipPath: `inset(${(t.r / ROWS) * 100}% ${(1 - (t.c + 1) / COLS) * 100}% ${(1 - (t.r + 1) / ROWS) * 100}% ${(t.c / COLS) * 100}%)`, "--dx": `${t.dx}px`, "--dy": `${t.dy}px`, animationDelay: `${t.del}ms` }}>
          <Icon name={name} size={120} stroke={1.1} />
        </i>
      ))}
    </span>
  );
}

/* Card media: your image if set, otherwise a soft gradient panel with a matching icon */
export function Media({ name, label, icon = "bot", tint = 0, ratio = "16/10", className = "" }) {
  const src = IMAGES[name];
  const s = { "--ratio": ratio };
  if (src) return <div className={`media ${className}`} style={s}><img src={src.startsWith("/") ? asset(src) : src} alt={label} loading="lazy" /></div>;
  return (
    <div className={`media media--empty tint${tint % 6} ${className}`} style={s} role="img" aria-label={`Image placeholder: ${label}`}>
      <PixelIcon name={icon} />
    </div>
  );
}

export const Eyebrow = ({ children }) => <span className="eyebrow">{children}</span>;

export function SectionHead({ eyebrow, title, text, center, children }) {
  return (
    <div className={`shead ${center ? "shead--center" : ""}`}>
      <div>{eyebrow && <div data-reveal><Eyebrow>{eyebrow}</Eyebrow></div>}<H2>{title}</H2></div>
      {(text || children) && <div data-reveal style={{ "--d": "160ms" }}>{text && <p>{text}</p>}{children}</div>}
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
      <div className="wrap cta__inner">
        <div data-reveal><Eyebrow>{eyebrow}</Eyebrow></div>
        <H2>{title || <>Name one bottleneck. <span className="hl">We'll build the agent around it.</span></>}</H2>
        <p className="lede" data-reveal style={{ "--d": "180ms" }}>{text || "Tell us where repetitive work piles up in your operation. We'll map the process, show you the agent we'd build, and where your team stays in control."}</p>
        <div data-reveal style={{ "--d": "260ms" }}><MainCtas /></div>
      </div>
    </section>
  );
}

/* Simple page hero used on inner pages */
export function PageHero({ eyebrow, title, text, children, aside, theme = "dark" }) {
  return (
    <section className={`${theme} phero`}>
      <div className={`wrap phero__inner ${aside ? "phero__inner--split" : ""}`}>
        <div>
          {eyebrow && <div data-reveal><Eyebrow>{eyebrow}</Eyebrow></div>}
          <H1 className="phero__title">{title}</H1>
          {text && <p className="lede" data-reveal style={{ "--d": "200ms" }}>{text}</p>}
          {children && <div className="phero__extra" data-reveal style={{ "--d": "300ms" }}>{children}</div>}
        </div>
        {aside && <div data-reveal style={{ "--d": "180ms" }}>{aside}</div>}
      </div>
    </section>
  );
}
