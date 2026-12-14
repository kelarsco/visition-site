import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Solutions from "./pages/Solutions.jsx";
import SolutionDetail from "./pages/SolutionDetail.jsx";
import Agents from "./pages/Agents.jsx";
import AgentDetail from "./pages/AgentDetail.jsx";
import Workflows from "./pages/Workflows.jsx";
import Industries from "./pages/Industries.jsx";
import Integrations from "./pages/Integrations.jsx";
import CaseStudies from "./pages/CaseStudies.jsx";
import About from "./pages/About.jsx";
import Resources from "./pages/Resources.jsx";
import Contact from "./pages/Contact.jsx";
import GoogleVisibility from "./pages/GoogleVisibility.jsx";
import Workspace from "./pages/Workspace.jsx";
import AuthLayout from "./app/AuthLayout.jsx";
import Auth from "./app/Auth.jsx";
import Onboarding from "./app/Onboarding.jsx";
import Setup from "./app/Setup.jsx";
import AppShell from "./app/AppShell.jsx";
import Overview from "./app/Overview.jsx";
import MyAgents from "./app/MyAgents.jsx";
import AgentDetailApp from "./app/AgentDetailApp.jsx";
import Browse from "./app/Browse.jsx";
import Builder from "./app/Builder.jsx";
import AppWorkflows from "./app/Workflows.jsx";
import Requests from "./app/Requests.jsx";
import Learn from "./app/Learn.jsx";
import Settings from "./app/Settings.jsx";
import NotFound from "./pages/NotFound.jsx";

// Future client workspace: add <Route path="/app/*" element={<WorkspaceApp />} /> here.
export default function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="signup" element={<Auth initial="signup" />} />
        <Route path="login" element={<Auth initial="login" />} />
        <Route path="onboarding" element={<Onboarding />} />
        <Route path="setup" element={<Setup />} />
      </Route>
      <Route path="app" element={<AppShell />}>
        <Route index element={<Overview />} />
        <Route path="agents" element={<MyAgents />} />
        <Route path="agents/:slug" element={<AgentDetailApp />} />
        <Route path="browse" element={<Browse />} />
        <Route path="builder" element={<Builder />} />
        <Route path="workflows" element={<AppWorkflows />} />
        <Route path="requests" element={<Requests />} />
        <Route path="learn" element={<Learn />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="solutions" element={<Solutions />} />
        <Route path="solutions/:slug" element={<SolutionDetail />} />
        <Route path="agents" element={<Agents />} />
        <Route path="agents/:slug" element={<AgentDetail />} />
        <Route path="workflows" element={<Workflows />} />
        <Route path="industries" element={<Industries />} />
        <Route path="integrations" element={<Integrations />} />
        <Route path="case-studies" element={<CaseStudies />} />
        <Route path="about" element={<About />} />
        <Route path="resources" element={<Resources />} />
        <Route path="contact" element={<Contact />} />
        <Route path="google-visibility" element={<GoogleVisibility />} />
        <Route path="workspace" element={<Workspace />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
