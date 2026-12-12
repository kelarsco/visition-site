import { CtaBand, Eyebrow, ImageSlot, MainCtas, PageHero, SectionHead, Ticks } from "../components/Ui.jsx";

export default function CaseStudies() {
  return (
    <>
      <PageHero eyebrow="Case studies" title={<>Operational problems, <span className="hl">solved and measured.</span></>} text="Every case study follows one structure: the problem, what we built, how the workflow runs, and verified results from the client. Our first pilots are in progress.">
        <MainCtas start="Become a pilot client" />
      </PageHero>

      <section className="light sec">
        <div className="wrap">
          <SectionHead eyebrow="Case study format" title={<>How a freight company <span className="hl">reduced manual POD follow-ups.</span></>} text="Illustrative format. The results section stays empty until the client verifies the numbers." />
          <div className="cs" data-reveal>
            <div className="cs__flow">{["Problem", "Solution", "Workflow", "Results"].map((x, i) => <span key={x}><b>{String(i + 1).padStart(2, "0")}</b>{x}</span>)}</div>
            <div className="grid g3">
              <div className="card"><Eyebrow>Before</Eyebrow><Ticks items={["Drivers were contacted manually.", "Operations staff checked documents individually.", "Billing waited for document confirmation."]} /></div>
              <div className="card card--slate"><Eyebrow>What Visition built</Eyebrow><Ticks items={["Automated POD detection", "Driver follow-up agent", "BOL/POD comparison", "Exception handling", "Billing notifications"]} /></div>
              <div className="card cs__results">
                <Eyebrow>Results</Eyebrow>
                {["Follow-up time saved", "Document turnaround time", "Complete records"].map((m) => <div key={m} className="cs__metric"><span className="muted">{m}</span><b>Pending verification</b></div>)}
              </div>
            </div>
            <ImageSlot name="case-study-1" label="Client logo or workflow screenshot" ratio="21/8" style={{ marginTop: 20 }} />
          </div>
        </div>
      </section>

      <section className="dark sec">
        <div className="wrap split">
          <div data-reveal><Eyebrow>Our rule</Eyebrow><h2 className="h2">No invented numbers. <span className="hl">No made-up testimonials.</span></h2></div>
          <p className="lede" data-reveal>When a case study goes up here, the client has approved it and the metrics come from their own records. If you'd like to be one of the first, we'll scope a pilot around one bottleneck.</p>
        </div>
      </section>
      <CtaBand eyebrow="Pilot programme" title={<>Be our <span className="hl">next case study.</span></>} />
    </>
  );
}
