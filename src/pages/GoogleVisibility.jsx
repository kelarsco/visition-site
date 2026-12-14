import { Icon } from "../components/Icons.jsx";
import { CtaBand, Eyebrow, ImageSlot, MainCtas, PageHero, SectionHead, Ticks } from "../components/Ui.jsx";

const ITEMS = [
  ["Google Business Profile recovery", "For suspended, disabled or unverified listings: find the cause, prepare evidence, follow up the appeal."],
  ["Maps visibility", "Correct categories, services, areas, photos and posts so you show up for \"near me\" searches."],
  ["Review management", "Policy-based removal requests for unfair reviews, and a steady way to ask happy customers for reviews."],
  ["Websites that book jobs", "Fast, mobile-first sites with clear service pages and quote forms."],
];

export default function GoogleVisibility() {
  return (
    <>
      <PageHero eyebrow="Supporting service" title={<>Get found on Google, <span className="hl">win the call.</span></>} text="Alongside our AI agents, we help logistics businesses show up when customers search. This is a smaller service, and some clients start here." aside={<ImageSlot name="google-visibility" label="Maps or listing screenshot" ratio="5/4" />}>
        <MainCtas />
      </PageHero>
      <section className="light sec">
        <div className="wrap">
          <SectionHead eyebrow="What we do" title="Four ways we help." />
          <div className="grid g2">{ITEMS.map(([t, d], i) => <article key={t} className="card" data-reveal style={{ "--d": `${(i % 2) * 70}ms` }}><div className="prob__top"><span className={`ictile tint${i % 6}`}><Icon name={["shield", "map-pin", "message", "globe"][i]} size={20} /></span><span className="num">{String(i + 1).padStart(2, "0")}</span></div><h3 className="h3s">{t}</h3><p className="muted">{d}</p></article>)}</div>
          <p className="note" style={{ marginTop: 22 }}>Google decides what is reinstated, ranked or removed. We never promise a specific outcome or position.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
