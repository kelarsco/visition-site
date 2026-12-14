import { Link } from "react-router-dom";
import { Icon, AGENT_ICON } from "../components/Icons.jsx";

export const PageHead = ({ title, text, children }) => (
  <div className="phd"><div><h1>{title}</h1>{text && <p className="muted">{text}</p>}</div>{children && <div className="phd__act">{children}</div>}</div>
);
export const Empty = ({ icon = "bot", title, text, children }) => (
  <div className="empty"><span className="ictile tint0"><Icon name={icon} size={24} /></span><h3>{title}</h3><p className="muted">{text}</p>{children}</div>
);
export const SampleNote = ({ children }) => <p className="sample"><Icon name="clock" size={14} />{children || "Sample data: agents run on example loads so you can see how monitoring looks."}</p>;
export const AgentAvatar = ({ slug, i = 0, size = 22 }) => <span className={`ictile tint${i % 6}`}><Icon name={AGENT_ICON[slug] || "bot"} size={size} /></span>;
export const KindTag = ({ kind }) => <em className={`tag ${kind === "flag" ? "tag--amber" : "tag--mint"}`}>{{ check: "Checked", action: "Action", done: "Done", flag: "Needs you" }[kind]}</em>;
export { Link };
