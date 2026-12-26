export type Vertical =
  | "orbital"
  | "energy"
  | "health"
  | "logistics"
  | "finance"
  | "civic"
  | "media"
  | "legal"
  | "climate"
  | "compute"
  | "maritime"
  | "agrifood";

export interface Agent {
  id: string;
  callsign: string;
  role: string;
}

export interface JobTemplate {
  id: string;
  title: string;
  vertical: Vertical;
  agentId: string;
  shorthand: string;
}

export const PROTOCOL_NAME = "Faith.Emezue Droidspeak";
export const TICKER = "FAITH";
export const RUNTIME = "Digital Droid Bridge";

export const AGENTS: Agent[] = [
  { id: "kite-07", callsign: "KITE-07", role: "architect" },
  { id: "spar-12", callsign: "SPAR-12", role: "welder" },
  { id: "haul-03", callsign: "HAUL-03", role: "hauler" },
  { id: "iris-21", callsign: "IRIS-21", role: "inspector" },
  { id: "rig-09", callsign: "RIG-09", role: "rigger" },
  { id: "forge-44", callsign: "FORGE-44", role: "former" },
  { id: "nest-18", callsign: "NEST-18", role: "fitter" },
  { id: "arc-02", callsign: "ARC-02", role: "grid" },
  { id: "drift-33", callsign: "DRIFT-33", role: "scout" },
  { id: "anchor-01", callsign: "ANCHOR-01", role: "dock" },
];

export const PULSE_TEMPLATES: JobTemplate[] = [
  {
    id: "pulse-keel-lock",
    title: "Keel torque lock",
    vertical: "orbital",
    agentId: "spar-12",
    shorthand: "KEEL.TQ LOCK // spec-ok",
  },
  // ... (abbreviated for this example, but in real I need full)
  {
    id: "pulse-barcode-scan",
    title: "Barcode scanner lock",
    vertical: "logistics",
    agentId: "haul-03",
    shorthand: "BAR.SCAN LOCK // code-ok",
  },
];
