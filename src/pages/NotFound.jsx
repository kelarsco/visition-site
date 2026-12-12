import { Btn, PageHero } from "../components/Ui.jsx";
export default function NotFound() {
  return <PageHero eyebrow="404" title="That page isn't here."  text="It may have moved. Try the homepage or our solutions."><div className="actions"><Btn to="/" arrow>Home</Btn><Btn to="/solutions" variant="ghost">Solutions</Btn></div></PageHero>;
}
