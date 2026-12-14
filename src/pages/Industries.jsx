import { Link } from "react-router-dom";
import { CtaBand, ImageSlot, MainCtas, PageHero, SectionHead } from "../components/Ui.jsx";
import { Icon } from "../components/Icons.jsx";
import { INDUSTRIES } from "../data/industries.js";
import { solutionBySlug } from "../data/solutions.js";

const ICONS = ["search", "truck", "globe", "layers", "box", "building", "route"];

export default function Industries() {
  return (
    <>
      <PageHero eyebrow="Industries" title={<>Built for the businesses <span className="hl">that move freight.</span></>} text="Every segment runs on different paperwork and different handoffs. We build around yours." aside={<ImageSlot name="industries-hero" label="Logistics operations image" ratio="5/4" />}>
        <MainCtas />
      </PageHero>
      <section className="light sec bridge-dark tint-mint">
        <div className="wrap">
          <SectionHead eyebrow="Segments" title="Who we build for." />
          <div className="grid g3">
            {INDUSTRIES.map((x, i) => (
              <article key={x.name} className="card ind" data-reveal style={{ "--d": `${(i % 3) * 70}ms` }}>
                <div className="prob__top"><span className={`ictile tint${i % 6}`}><Icon name={ICONS[i]} size={22} /></span><span className="num">{String(i + 1).padStart(2, "0")}</span></div>
                <h3>{x.name}</h3>
                <p className="muted">{x.text}</p>
                <div className="chips">{x.solutions.map((s) => <Link key={s} to={`/solutions/${s}`} className="chip chip--link">{solutionBySlug(s).name}</Link>)}</div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
