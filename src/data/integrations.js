// Integration status. CHECK THESE BEFORE LAUNCH: set each to what is true for Visition today.
//   ready   = we have built with it and can connect it now
//   api     = the tool has an API we connect through during a build
//   custom  = needs custom development for each client
//   planned = on the roadmap, not available yet
export const STATUS = {
  ready: { label: "Ready", note: "We build with it today" },
  api: { label: "Via API", note: "Connected through its API during your build" },
  custom: { label: "Custom", note: "Custom development per client" },
  planned: { label: "Planned", note: "On the roadmap" },
};

export const INTEGRATIONS = [
  { cat: "TMS", desc: "Where loads, drivers and statuses live.", items: [["McLeod", "custom"], ["MercuryGate", "custom"], ["Descartes", "custom"]] },
  { cat: "Freight marketplaces", desc: "Load boards for capacity and posting.", items: [["DAT", "planned"], ["Truckstop", "planned"], ["TIMOCOM", "planned"]] },
  { cat: "Communication", desc: "Where drivers, carriers and customers talk to you.", items: [["Gmail", "api"], ["Outlook", "api"], ["WhatsApp", "api"]] },
  { cat: "Automation", desc: "Execution engines we run agent workflows on.", items: [["n8n", "ready"], ["Make", "ready"]] },
  { cat: "Accounting", desc: "Invoices, bills and payments.", items: [["QuickBooks", "api"], ["Xero", "api"]] },
  { cat: "Tracking", desc: "ELD, GPS and visibility data.", items: [["Samsara", "api"], ["Motive", "api"], ["project44", "custom"]] },
  { cat: "Storage", desc: "Where documents get filed.", items: [["Google Drive", "api"], ["SharePoint", "api"]] },
];
