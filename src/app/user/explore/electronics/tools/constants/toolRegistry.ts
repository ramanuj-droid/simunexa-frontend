
import { electronicsTools } from "./tools";

// ================= WORKSPACE TYPES =================

export type WorkspaceType =
  | "calculator"
  | "visualizer"
  | "simulator";

export interface ToolRegistryEntry {
  id: string;
  name: string;
  description: string;
  category: string;
  type: WorkspaceType;
}

// ================= VISUALIZER TOOLS =================

const visualizerTools = [
  "Logic Gate Truth Table",
];

// ================= SIMULATOR TOOLS =================

const simulatorTools: string[] = [
  // Add future electronics simulators here.
];

// ================= CALCULATOR TOOLS =================

const calculatorTools = [
  "Resistor Color Code Calculator",
  "Op-Amp Calculator",
  "LC Resonance Calculator",
  "Zener Diode Regulator Calculator",
  "Transistor Biasing Calculator",
  "BJT Operating Point Calculator",

  "RC Time Constant Calculator",
  "Frequency Calculator",
  "Wavelength Calculator",

  "Binary Converter",

  "Decibel Calculator",
  "Bandwidth Calculator",
  "Signal Sampling Calculator",
];

// ================= WORKSPACE TYPE RESOLVER =================

const getWorkspaceType = (name: string): WorkspaceType => {
  if (visualizerTools.includes(name)) {
    return "visualizer";
  }

  if (simulatorTools.includes(name)) {
    return "simulator";
  }

  if (calculatorTools.includes(name)) {
    return "calculator";
  }

  return "calculator";
};

// ================= ELECTRONICS TOOL REGISTRY =================

export const electronicsToolRegistry: Record<
  string,
  ToolRegistryEntry
> = Object.fromEntries(
  electronicsTools.map((tool) => {
    const toolId = tool.route.split("/").filter(Boolean).pop()!;

    return [
      toolId,
      {
        id: tool.id,
        name: tool.name,
        description: tool.description,
        category: tool.category,
        type: getWorkspaceType(tool.name),
      },
    ];
  })
);
