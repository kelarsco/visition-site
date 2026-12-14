import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { agentBySlug } from "../data/agents.js";
import { useApp } from "../lib/store.js";

// Sample-data simulation: lets a client see how agent monitoring looks.
// Nothing here touches real systems.
const Sim = createContext(null);
export const useSim = () => useContext(Sim);

const rid = () => Math.random().toString(36).slice(2, 8);
const load = () => String(40000 + Math.floor(Math.random() * 9999));

function makeEvent(slug, n, agoMs = 0) {
  const a = agentBySlug(slug);
  const [, text, kind] = a.activity[n % a.activity.length];
  return { id: rid(), slug, agent: a.name, text: text.replace(/\b\d{5}\b/, load()), kind, ts: Date.now() - agoMs };
}

export function SimProvider({ children }) {
  const { user } = useApp();
  const running = useMemo(() => (user?.agents || []).filter((a) => a.status === "running").map((a) => a.slug), [user?.agents]);
  const key = running.join(",");
  const [events, setEvents] = useState([]);
  const [approvals, setApprovals] = useState([]);
  const [tasks, setTasks] = useState(0);
  const n = useRef(0);

  // seed when the set of running agents changes
  useEffect(() => {
    const seed = [];
    running.forEach((s, i) => { for (let k = 0; k < 3; k++) seed.push(makeEvent(s, k, (i * 3 + k + 1) * 4 * 60000)); });
    seed.sort((a, b) => b.ts - a.ts);
    setEvents(seed);
    setApprovals((old) => [...old.filter((o) => running.includes(o.slug)), ...seed.filter((e) => e.kind === "flag").map((e) => ({ ...e, id: e.id }))].slice(0, 6));
    setTasks(running.length * 24 + seed.length);
  }, [key]); // eslint-disable-line

  // tick
  useEffect(() => {
    if (!running.length) return;
    const t = setInterval(() => {
      const slug = running[Math.floor(Math.random() * running.length)];
      const e = makeEvent(slug, n.current++);
      setEvents((x) => [e, ...x].slice(0, 40));
      setTasks((x) => x + 1);
      if (e.kind === "flag") setApprovals((x) => [e, ...x].slice(0, 6));
    }, 4500);
    return () => clearInterval(t);
  }, [key]); // eslint-disable-line

  const resolve = (id, ok) => setApprovals((x) => x.filter((a) => a.id !== id));
  return <Sim.Provider value={{ events, approvals, tasks, resolve, running }}>{children}</Sim.Provider>;
}

export const ago = (ts) => { const m = Math.max(0, Math.round((Date.now() - ts) / 60000)); return m < 1 ? "just now" : m < 60 ? `${m} min ago` : `${Math.round(m / 60)} h ago`; };
