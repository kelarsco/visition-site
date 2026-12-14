// Demo store: no server, no real authentication.
// Everything lives in this browser (localStorage). Swap this file for real API calls later.
import { useSyncExternalStore } from "react";
import { solutionBySlug } from "../data/solutions.js";

const KEY = "visition.workspace.demo.v1";
const empty = () => ({ session: null, users: {} });

function load() {
  try { const r = localStorage.getItem(KEY); if (r) return JSON.parse(r); } catch (e) { /* storage blocked */ }
  return empty();
}
let state = load();
const subs = new Set();
function commit(next) {
  state = next;
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage blocked: stays in memory */ }
  subs.forEach((f) => f());
}
const subscribe = (f) => { subs.add(f); return () => subs.delete(f); };
const getState = () => state;
const keyOf = (email) => (email || "").trim().toLowerCase();
const nameFromEmail = (e) => { const n = keyOf(e).split("@")[0].replace(/[._-]+/g, " ").trim(); return n ? n.replace(/\b\w/g, (c) => c.toUpperCase()) : "Guest"; };

function patchUser(fn) {
  const k = state.session; if (!k || !state.users[k]) return null;
  const nu = fn(state.users[k]);
  commit({ ...state, users: { ...state.users, [k]: nu } });
  return nu;
}

export const AREA_TO_SOLUTION = {
  Procurement: "freight-procurement",
  Dispatch: "dispatch-operations",
  Documents: "document-processing",
  Tracking: "shipment-tracking",
  "Carrier management": "carrier-management",
  Billing: "finance-billing",
};

export function recommendAgents(profile) {
  const out = [];
  (profile?.areas || []).forEach((a) => {
    const sol = solutionBySlug(AREA_TO_SOLUTION[a]);
    sol && sol.agents.forEach((s) => out.includes(s) || out.push(s));
  });
  return (out.length ? out : ["pod-collector", "document-processor", "tracking-agent"]).slice(0, 6);
}

export const actions = {
  signUp({ name, email }) {
    const k = keyOf(email);
    const existing = state.users[k];
    const user = existing || { id: "u_" + Date.now().toString(36), name: name?.trim() || nameFromEmail(email), email: k, createdAt: Date.now(), profile: null, workspace: null, agents: [], requests: [] };
    if (existing && name?.trim()) user.name = name.trim();
    commit({ session: k, users: { ...state.users, [k]: user } });
    return user;
  },
  logIn({ email }) { return actions.signUp({ name: "", email }); },
  logOut() { commit({ ...state, session: null }); },
  saveProfile(profile) { return patchUser((u) => ({ ...u, profile, name: profile.name || u.name })); },
  createWorkspace() {
    return patchUser((u) => ({
      ...u,
      workspace: { name: `${u.profile?.company || u.name}'s workspace`, createdAt: Date.now(), recommended: recommendAgents(u.profile) },
    }));
  },
  addAgent(slug) { return patchUser((u) => (u.agents.some((a) => a.slug === slug) ? u : { ...u, agents: [...u.agents, { slug, status: "running", addedAt: Date.now() }] })); },
  setAgentStatus(slug, status) { return patchUser((u) => ({ ...u, agents: u.agents.map((a) => (a.slug === slug ? { ...a, status } : a)) })); },
  removeAgent(slug) { return patchUser((u) => ({ ...u, agents: u.agents.filter((a) => a.slug !== slug) })); },
  addRequest(req) {
    let made = null;
    patchUser((u) => { made = { id: "REQ-" + (1001 + u.requests.length), createdAt: Date.now(), status: "Submitted", ...req }; return { ...u, requests: [made, ...u.requests] }; });
    return made;
  },
  removeRequest(id) { return patchUser((u) => ({ ...u, requests: u.requests.filter((r) => r.id !== id) })); },
  resetWorkspace() { return patchUser((u) => ({ ...u, workspace: null, agents: [], requests: [] })); },
  resetAll() { commit(empty()); },
};

export function useApp() {
  const s = useSyncExternalStore(subscribe, getState, getState);
  const user = s.session ? s.users[s.session] || null : null;
  return { user, ...actions };
}

// Where should a signed-in user go next?
export function nextRoute(u) {
  if (!u) return "/signup";
  if (!u.profile) return "/onboarding";
  if (!u.workspace) return "/setup";
  return "/app";
}

// Send a request to the Visition team. With no endpoint configured it is only saved in this browser.
export async function deliver(endpoint, payload) {
  if (!endpoint) return "local";
  try {
    const r = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
    return r.ok ? "sent" : "failed";
  } catch (e) { return "failed"; }
}
