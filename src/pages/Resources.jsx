import { CtaBand, Eyebrow, ImageSlot, PageHero, SectionHead } from "../components/Ui.jsx";
import { RESOURCES } from "../data/resources.js";

export default function Resources() {
  return (
    <>
      <PageHero eyebrow="Resources" title={<>Guides for <span className="hl">logistics operations and AI.</span></>} text="SOP guides, operations insights and AI implementation articles. We're writing the first ones now." />
      <section className="light sec">
        <div className="wrap">
          <SectionHead eyebrow="Library" title="Coming soon." text="Each title below is planned. They'll link here when published." />
          <div className="grid g3">
            {RESOURCES.map((r, i) => (
              <article key={r.title} className="card res" data-reveal style={{ "--d": `${(i % 3) * 70}ms` }}>
                {r.img && <ImageSlot name={r.img} label="Article image" ratio="16/9" />}
                <span className="tag">{r.type}</span>
                <h3>{r.title}</h3>
                {r.ready ? <a className="textlink" href={r.url}>Read →</a> : <span className="note">Coming soon</span>}
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
