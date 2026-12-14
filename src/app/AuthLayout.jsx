import { Link, Outlet } from "react-router-dom";
import { usePageEffects } from "../components/Layout.jsx";
import { asset } from "../components/Ui.jsx";

export default function AuthLayout() {
  usePageEffects();
  return (
    <div className="authl dark">
      <header className="authl__top">
        <Link to="/" aria-label="Visition home"><img src={asset("/assets/visition-logo.png")} alt="Visition" width="709" height="180" /></Link>
        <Link to="/" className="textlink">← Back to website</Link>
      </header>
      <main className="authl__main"><Outlet /></main>
      <footer className="authl__foot">Demo mode: no passwords are checked and nothing is emailed. Your information stays in this browser.</footer>
    </div>
  );
}
