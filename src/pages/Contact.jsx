import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Btn, Check, Eyebrow, PageHero } from "../components/Ui.jsx";
import { CONFIG } from "../config.js";

export default function Contact() {
  const [params] = useSearchParams();
  const demo = params.get("type") === "demo";
  const [status, setStatus] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const v = Object.fromEntries(["name", "company", "email", "type", "stack", "message"].map((k) => [k, (fd.get(k) || "").toString().trim()]));
    v.areas = fd.getAll("area").join(", ");
    v.request = demo ? "Book a demo" : "Get started";
    if (CONFIG.formEndpoint) {
      setStatus("Sending…");
      fetch(CONFIG.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(v) })
        .then((r) => { if (!r.ok) throw 0; e.target.reset(); setStatus("Thanks. Your request is in and we'll reply soon."); })
        .catch(() => setStatus("Something went wrong. Please use WhatsApp or email instead."));
    } else {
      setStatus(`Opening your email app… If nothing opens, email ${CONFIG.email}.`);
      const body = [`Name: ${v.name}`, `Company: ${v.company}`, `Email: ${v.email}`, `Business type: ${v.type}`, `Help with: ${v.areas}`, `Current tools: ${v.stack}`, "", "Bottleneck:", v.message].join("\n");
      window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(v.request + " request from " + v.company)}&body=${encodeURIComponent(body)}`;
    }
  };

  return (
    <>
      <PageHero eyebrow="Contact" title={demo ? <>Book a <span className="hl">demo.</span></> : <>Let's <span className="hl">get started.</span></>} text="Tell us where repetitive work piles up. We'll come back with the agent we'd build, and where your team stays in control." />
      <section className="light sec">
        <div className="wrap split split--top">
          <div data-reveal>
            <Eyebrow>What happens next</Eyebrow>
            <ol className="olist">
              {["We read your request and reply within one business day.", "A short operational assessment call about your process.", "A proposal: the agent, its SOP, integrations and approval points."].map((x, i) => <li key={x}><span className="num">{i + 1}</span>{x}</li>)}
            </ol>
            <div className="actions" style={{ marginTop: 30 }}>
              <Btn href={CONFIG.bookingUrl} variant="slate" arrow>Pick a time directly</Btn>
              <Btn href={CONFIG.whatsapp} variant="ghost">WhatsApp</Btn>
            </div>
            <p className="muted" style={{ marginTop: 18 }}>Or email <a className="ul" href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a></p>
          </div>
          <form className="form" onSubmit={submit} data-reveal style={{ "--d": "100ms" }} aria-label="Contact form">
            <div className="two"><label>Name<input name="name" required autoComplete="name" /></label><label>Company<input name="company" required autoComplete="organization" /></label></div>
            <div className="two"><label>Email<input type="email" name="email" required autoComplete="email" /></label>
              <label>Business type<select name="type" required defaultValue=""><option value="" disabled>Select</option>{["Freight broker", "Carrier", "Freight forwarder", "3PL", "Courier", "Warehouse", "Fleet operator", "Other"].map((o) => <option key={o}>{o}</option>)}</select></label></div>
            <fieldset><legend>Where do you want help?</legend>
              <div className="pick">{["Procurement", "Dispatch", "Documents", "Tracking", "Carrier management", "Billing"].map((o) => <label key={o}><input type="checkbox" name="area" value={o} /><span>{o}</span></label>)}</div>
            </fieldset>
            <label>Tools you use today (TMS, email, WhatsApp…)<input name="stack" /></label>
            <label>Which repetitive task costs your team the most time?<textarea name="message" rows="4" /></label>
            <button className="btn btn--slate btn--block" type="submit">{demo ? "Request a demo" : "Get started"}</button>
            <p className="form__st" role="status">{status}</p>
          </form>
        </div>
      </section>
    </>
  );
}
